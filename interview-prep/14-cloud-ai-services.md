# Cloud AI Services

[Interview prep index](README.md) · Roadmap: [Layer 8](../roadmap/08-ai-inference/) · Source: *DevOps Interview Q&A: Tool by Tool* (14. Cloud AI Services)

## Azure AI Foundry

1. **What is it?** Azure's platform to build, evaluate and deploy AI apps and agents, with a catalog of models.
2. **What is a Foundry project?** A workspace that holds model deployments, connections, agents and evaluations.
3. **How do you call a deployed model?** Through its endpoint with an API key or, better, Entra ID authentication.
4. **How would you use it in a pipeline?** Call a model to analyze CI failure logs and suggest fixes, with human approval before any change.
5. **How do you evaluate quality and safety?** Built-in evaluators, content filters, and test datasets before release.

## Azure OpenAI Service

1. **What is it?** OpenAI models hosted on Azure with enterprise security, private networking and regional data controls.
2. **What is a deployment?** A named instance of a model that your app calls.
3. **How do you control cost and limits?** Token quotas, rate limits, max tokens, and monitoring usage.
4. **How do you secure it?** Managed Identity, private endpoints, and content filtering.
5. **How do you reduce hallucinations?** Retrieval-augmented generation with grounded context, clear prompts, and low temperature.
