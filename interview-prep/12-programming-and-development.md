# Programming and Development

[Interview prep index](README.md) · Roadmap: [Layer 2](../roadmap/02-programming-languages/) · Source: *DevOps Interview Q&A: Tool by Tool* (12. Programming and Development)

## Java

1. **JDK vs JRE vs JVM?** The JVM runs bytecode. The JRE is JVM plus libraries. The JDK adds the compiler and tools.
2. **What is garbage collection?** Automatic memory reclamation for objects that are no longer referenced.
3. **== vs .equals()?** == compares references. .equals() compares content when overridden.
4. **Abstract class vs interface?** An abstract class can hold state. An interface defines a contract, and a class can implement many.
5. **Checked vs unchecked exceptions?** Checked exceptions must be handled or declared. Unchecked extend RuntimeException.
6. **What is a JAR vs WAR?** A JAR packages libraries or apps. A WAR packages web apps for a servlet container.

## JavaScript

1. **var, let, const?** var is function-scoped. let and const are block-scoped, and const cannot be reassigned.
2. **What is a closure?** A function that remembers variables from its outer scope.
3. **== vs ===?** == coerces types. === compares type and value.
4. **Promises and async/await?** Handle asynchronous results. await pauses inside an async function until the promise settles.
5. **What is the event loop?** It processes the call stack and queues so single-threaded JS can handle async work.

## React

1. **What is the virtual DOM?** An in-memory representation that React diffs to update the real DOM efficiently.
2. **Props vs state?** Props are inputs passed down. State is data owned and changed by the component.
3. **useEffect?** Runs side effects after render, with a dependency array controlling when.
4. **Why keys in lists?** They help React track items between renders.
5. **How do you deploy a React app?** npm run build, then serve the static output from NGINX, S3 with a CDN, or a container.

## Node.js

1. **What is Node.js?** A JavaScript runtime built on V8 with an event-driven, non-blocking I/O model.
2. **Why is it single-threaded yet scalable?** The event loop handles I/O asynchronously, and CPU-heavy work goes to worker threads or separate processes.
3. **package.json vs package-lock.json?** The first declares dependencies. The lock file pins exact versions for reproducible installs.
4. **npm install vs npm ci?** npm ci installs exactly from the lock file and is preferred in CI.
5. **How do you run Node in production?** Containerize it, run as non-root, set NODE_ENV=production, handle SIGTERM, and add health endpoints.

## Angular

1. **What is Angular?** A TypeScript-based front-end framework with components, services, routing and dependency injection.
2. **Component, module, service?** A component controls a view. A service holds shared logic. Modules (or standalone components) organize the app.
3. **Data binding types?** Interpolation, property binding, event binding and two-way binding.
4. **How do you build for production?** ng build with production configuration, and serve static files.

## Spring Boot

1. **What does Spring Boot add to Spring?** Auto-configuration, starters, embedded server and production-ready features.
2. **What is dependency injection?** The framework supplies an object's dependencies instead of the object creating them.
3. **What is Spring Boot Actuator?** Endpoints for health, metrics and info, commonly used for probes and Prometheus scraping.
4. **How do you configure per environment?** Profiles with application-dev.yml and application-prod.yml, plus environment variables.
5. **How do you containerize it?** Build the JAR, then a multi-stage Dockerfile with a slim JRE image.

## Laravel

1. **What is Laravel?** A PHP framework with MVC, Eloquent ORM, routing, queues and Artisan CLI.
2. **What are migrations?** Version-controlled database schema changes.
3. **What is the .env file?** Environment-specific configuration that must never be committed.
4. **Deployment steps?** composer install --no-dev, php artisan migrate --force, and cache config, routes and views.
5. **How do queues work?** Jobs are pushed to a queue driver such as Redis and processed by workers, which Supervisor keeps running.
