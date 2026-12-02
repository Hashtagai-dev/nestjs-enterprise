# Extract a module into a service
Only when it needs independent scaling, deployment or team ownership.
1. Make sure other modules use only its facade and events (no shared tables).
2. Replace the facade implementation with an HTTP/gRPC client; events through a real broker.
3. Move its tables to its own database; migrate data.
4. Add timeouts, retries and circuit breaking on the client; contract tests.
