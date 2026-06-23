# Offline Strategy

## Optimistic Updates

Transactions are saved locally before the app attempts to send them to the API. This keeps the UI responsive and lets the user continue using the app without waiting for network availability.

The repository flow is:

```text
create transaction
  -> insert local row with sync_status = pending
  -> if online, POST to API
  -> if success, replace local row with synced server result
  -> if failure or offline, keep local row pending
```

## Pending Sync

Pending synchronization is represented by local rows marked as pending. A dedicated `pending_sync` table or equivalent queue can store operation metadata such as operation type, entity id, payload snapshot, retry count and last error.

Retries should run when the app regains connectivity and can use exponential backoff to avoid hammering the API.

```text
pending_sync
  id
  entity_type
  entity_id
  operation
  payload
  retry_count
  last_error
  created_at
  updated_at
```

## Conflict Resolution

The default conflict rule is server wins with timestamp comparison. When a remote version has a newer `updated_at`, the local cache is replaced by the server version. When the local pending operation is newer, the sync worker retries the local change.

The app should keep conflict handling inside the data layer so domain use cases continue working with clean entities and `Result<T, Failure>`.
