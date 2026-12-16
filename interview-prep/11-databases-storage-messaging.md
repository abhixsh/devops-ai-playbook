# Databases, Object Storage and Messaging

[Interview prep index](README.md) · Roadmap: [Layer 4](../roadmap/04-databases-and-storage/) · Source: *DevOps Interview Q&A: Tool by Tool* (11. Databases, Object Storage and Messaging)

## SQL

1. **What is ACID?** Atomicity, Consistency, Isolation, Durability.
2. **What is an index and its trade-off?** It speeds up reads but slows writes and uses storage.
3. **INNER vs LEFT JOIN?** INNER returns matching rows only. LEFT returns all left rows, with NULLs for non-matches.
4. **How do you find a slow query?** EXPLAIN or EXPLAIN ANALYZE, the slow query log, and checking missing indexes.
5. **Primary key vs foreign key?** The primary key uniquely identifies a row. A foreign key references another table's key.
6. **How do you back up and restore safely?** Automated dumps or snapshots, tested restores, and defined RPO and RTO.

## MongoDB

1. **What is MongoDB?** A document database storing JSON-like (BSON) documents with a flexible schema.
2. **SQL vs MongoDB?** SQL is relational with strict schema and joins. MongoDB is document-oriented and scales horizontally more easily.
3. **Replica set?** A group of nodes with one primary and secondaries, giving automatic failover.
4. **Sharding?** Splits data across shards by a shard key to scale horizontally.
5. **How do you speed up queries?** Create indexes that match your query patterns and check with explain().

## Redis

1. **What is Redis used for?** In-memory cache, session store, rate limiting, queues and pub/sub.
2. **Persistence options?** RDB snapshots and AOF logging, or none for pure cache.
3. **Eviction policies?** allkeys-lru, volatile-lru, noeviction, and others when memory is full.
4. **Cache-aside pattern?** The app checks the cache, falls back to the database on a miss, then writes to the cache.
5. **High availability?** Replication with Sentinel, or Redis Cluster for sharding.

## MinIO

1. **What is MinIO?** Self-hosted, S3-compatible object storage.
2. **Why use it?** S3 API compatibility on-prem or in private cloud, such as for backups and artifacts.
3. **How does it protect data?** Erasure coding across drives and nodes.
4. **How do you access it?** The mc client or any S3 SDK, with access keys and bucket policies.

## RabbitMQ

1. **Why use a message broker?** Decoupling, buffering traffic spikes, async processing and retries.
2. **Core concepts?** Producer, exchange, binding, queue, consumer.
3. **Exchange types?** Direct, fanout, topic and headers.
4. **What are acknowledgements?** The consumer confirms processing. Without an ack, the message is redelivered.
5. **Dead-letter queue?** Holds messages that were rejected or expired, so failures can be inspected.
6. **Durability?** Durable queues plus persistent messages survive a broker restart.
