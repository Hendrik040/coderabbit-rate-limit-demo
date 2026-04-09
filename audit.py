from dataclasses import dataclass, asdict
from datetime import datetime, timezone
from typing import Any
import json

@dataclass
class AuditEvent:
    actor_id: str
    action: str
    resource_type: str
    resource_id: str
    metadata: dict[str, Any]
    timestamp: str = None

    def __post_init__(self):
        if self.timestamp is None:
            self.timestamp = datetime.now(timezone.utc).isoformat()

def log_event(db, event: AuditEvent) -> None:
    db.execute(
        """
        INSERT INTO audit_log (actor_id, action, resource_type, resource_id, metadata, created_at)
        VALUES (%s, %s, %s, %s, %s, %s)
        """,
        (event.actor_id, event.action, event.resource_type,
         event.resource_id, json.dumps(event.metadata), event.timestamp)
    )
