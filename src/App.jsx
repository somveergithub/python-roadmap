import { useState } from "react";

const roadmapData = [
  {
    phase: "Phase 1",
    title: "Python Mastery",
    duration: "Months 1-6",
    color: "#00d4aa",
    icon: "🐍",
    sections: [
      {
        title: "Core Language Deep Dive",
        items: [
          { topic: "Advanced OOP", detail: "Metaclasses, descriptors, __slots__, MRO, abstract classes", resource: "https://docs.python.org/3/reference/datamodel.html" },
          { topic: "Decorators & Context Managers", detail: "functools, wraps, contextlib, custom protocols", resource: "https://realpython.com/primer-on-python-decorators/" },
          { topic: "Generators & Iterators", detail: "yield, send(), throw(), itertools, lazy evaluation", resource: "https://realpython.com/introduction-to-python-generators/" },
          { topic: "Type System", detail: "typing module, Protocols, TypeVar, generics, mypy", resource: "https://mypy.readthedocs.io/en/stable/" },
          { topic: "Memory Management", detail: "GC, reference counting, weakref, object lifecycle", resource: "https://realpython.com/python-memory-management/" },
          { topic: "Concurrency Primitives", detail: "threading, multiprocessing, GIL internals", resource: "https://realpython.com/python-concurrency/" },
        ]
      },
      {
        title: "Async Programming",
        items: [
          { topic: "asyncio Internals", detail: "Event loop, coroutines, tasks, futures", resource: "https://docs.python.org/3/library/asyncio.html" },
          { topic: "aiohttp / httpx", detail: "Async HTTP clients and servers", resource: "https://docs.aiohttp.org/" },
          { topic: "Structured Concurrency", detail: "anyio, trio, task groups", resource: "https://anyio.readthedocs.io/" },
        ]
      },
      {
        title: "Testing Excellence",
        items: [
          { topic: "pytest Mastery", detail: "fixtures, parametrize, markers, plugins", resource: "https://docs.pytest.org/" },
          { topic: "Mocking & Patching", detail: "unittest.mock, pytest-mock, monkeypatching", resource: "https://realpython.com/python-mock-library/" },
          { topic: "Property-Based Testing", detail: "Hypothesis library for edge case generation", resource: "https://hypothesis.readthedocs.io/" },
          { topic: "TDD & BDD", detail: "Test-driven development patterns, behave", resource: "https://testdriven.io/blog/modern-tdd/" },
        ]
      }
    ]
  },
  {
    phase: "Phase 2",
    title: "Backend Engineering",
    duration: "Months 4-12",
    color: "#7c6fff",
    icon: "⚙️",
    sections: [
      {
        title: "Web Frameworks",
        items: [
          { topic: "FastAPI Deep Dive", detail: "Dependency injection, middleware, background tasks, WebSockets", resource: "https://fastapi.tiangolo.com/" },
          { topic: "Django ORM & Admin", detail: "QuerySets, signals, custom managers, migrations", resource: "https://docs.djangoproject.com/" },
          { topic: "REST API Design", detail: "RESTful principles, versioning, HATEOAS, OpenAPI/Swagger", resource: "https://restfulapi.net/" },
          { topic: "GraphQL", detail: "Strawberry, Ariadne, schema design, N+1 problem", resource: "https://strawberry.rocks/" },
          { topic: "gRPC & Protobuf", detail: "Service definition, streaming, deadlines", resource: "https://grpc.io/docs/languages/python/" },
        ]
      },
      {
        title: "Databases",
        items: [
          { topic: "PostgreSQL Advanced", detail: "JSONB, full-text search, window functions, CTEs, EXPLAIN ANALYZE", resource: "https://www.postgresql.org/docs/" },
          { topic: "SQLAlchemy 2.x", detail: "Core vs ORM, async sessions, connection pooling", resource: "https://docs.sqlalchemy.org/" },
          { topic: "Redis", detail: "Data structures, pub/sub, Lua scripts, caching patterns", resource: "https://redis.io/docs/" },
          { topic: "NoSQL Patterns", detail: "MongoDB, DynamoDB data modeling, consistency models", resource: "https://www.mongodb.com/docs/" },
          { topic: "Database Design", detail: "Normalization, indexing strategies, query optimization", resource: "https://use-the-index-luke.com/" },
        ]
      },
      {
        title: "Messaging & Queues",
        items: [
          { topic: "Celery", detail: "Task queues, periodic tasks, routing, monitoring", resource: "https://docs.celeryq.dev/" },
          { topic: "Kafka", detail: "Producer/consumer patterns, partitioning, consumer groups", resource: "https://kafka-python.readthedocs.io/" },
          { topic: "RabbitMQ", detail: "AMQP protocol, exchanges, bindings, dead letters", resource: "https://www.rabbitmq.com/tutorials/tutorial-one-python" },
        ]
      }
    ]
  },
  {
    phase: "Phase 3",
    title: "System Design",
    duration: "Months 8-18",
    color: "#ff6b6b",
    icon: "🏗️",
    sections: [
      {
        title: "Architecture Patterns",
        items: [
          { topic: "Microservices", detail: "Service decomposition, inter-service communication, saga pattern", resource: "https://microservices.io/patterns/" },
          { topic: "Event-Driven Architecture", detail: "Event sourcing, CQRS, outbox pattern", resource: "https://martinfowler.com/articles/event-driven.html" },
          { topic: "Domain-Driven Design", detail: "Bounded contexts, aggregates, repositories, value objects", resource: "https://www.domainlanguage.com/ddd/" },
          { topic: "Hexagonal Architecture", detail: "Ports & adapters, dependency inversion, clean architecture", resource: "https://alistair.cockburn.us/hexagonal-architecture/" },
        ]
      },
      {
        title: "Scalability & Reliability",
        items: [
          { topic: "Load Balancing", detail: "Round-robin, least connections, consistent hashing", resource: "https://www.nginx.com/resources/glossary/load-balancing/" },
          { topic: "Caching Strategies", detail: "Cache-aside, write-through, CDN, cache invalidation", resource: "https://caching-tools.github.io/caching-patterns" },
          { topic: "Rate Limiting", detail: "Token bucket, sliding window, distributed limiting", resource: "https://stripe.com/blog/rate-limiters" },
          { topic: "Circuit Breaker", detail: "Fault tolerance, fallback patterns, Hystrix patterns", resource: "https://martinfowler.com/bliki/CircuitBreaker.html" },
          { topic: "CAP Theorem", detail: "Consistency, availability, partition tolerance trade-offs", resource: "https://www.ibm.com/topics/cap-theorem" },
        ]
      },
      {
        title: "API & Performance",
        items: [
          { topic: "API Gateway", detail: "Authentication, rate limiting, request transformation", resource: "https://docs.aws.amazon.com/apigateway/" },
          { topic: "Profiling Python", detail: "cProfile, py-spy, memory_profiler, line_profiler", resource: "https://realpython.com/python-profiling/" },
          { topic: "Optimizing Bottlenecks", detail: "NumPy, Cython, ctypes, C extensions", resource: "https://cython.readthedocs.io/" },
        ]
      }
    ]
  },
  {
    phase: "Phase 4",
    title: "DevOps & Cloud",
    duration: "Months 12-24",
    color: "#ffa94d",
    icon: "☁️",
    sections: [
      {
        title: "Containerization & Orchestration",
        items: [
          { topic: "Docker Advanced", detail: "Multi-stage builds, layer caching, security, distroless", resource: "https://docs.docker.com/" },
          { topic: "Kubernetes", detail: "Pods, deployments, services, ingress, HPA, RBAC", resource: "https://kubernetes.io/docs/home/" },
          { topic: "Helm Charts", detail: "Templating, values, hooks, chart repositories", resource: "https://helm.sh/docs/" },
        ]
      },
      {
        title: "CI/CD & Infrastructure",
        items: [
          { topic: "GitHub Actions", detail: "Workflows, matrix builds, secrets, reusable workflows", resource: "https://docs.github.com/actions" },
          { topic: "Infrastructure as Code", detail: "Terraform, Pulumi (Python), AWS CDK", resource: "https://developer.hashicorp.com/terraform" },
          { topic: "Service Mesh", detail: "Istio, Linkerd, mTLS, traffic management", resource: "https://istio.io/latest/docs/" },
        ]
      },
      {
        title: "Observability",
        items: [
          { topic: "Structured Logging", detail: "structlog, JSON logging, correlation IDs", resource: "https://www.structlog.org/" },
          { topic: "Metrics & Tracing", detail: "Prometheus, Grafana, OpenTelemetry, Jaeger", resource: "https://opentelemetry.io/docs/languages/python/" },
          { topic: "Alerting", detail: "SLOs, SLAs, error budgets, PagerDuty integration", resource: "https://sre.google/sre-book/table-of-contents/" },
        ]
      }
    ]
  },
  {
    phase: "Phase 5",
    title: "Security & Leadership",
    duration: "Months 18-36",
    color: "#51cf66",
    icon: "🛡️",
    sections: [
      {
        title: "Security Engineering",
        items: [
          { topic: "OWASP Top 10", detail: "Injection, broken auth, XSS, CSRF, SSRF prevention", resource: "https://owasp.org/Top10/" },
          { topic: "Auth & AuthZ", detail: "OAuth2, JWT, OIDC, RBAC, ABAC patterns", resource: "https://oauth.net/2/" },
          { topic: "Secrets Management", detail: "Vault, AWS Secrets Manager, encryption at rest/transit", resource: "https://developer.hashicorp.com/vault" },
          { topic: "Dependency Security", detail: "pip-audit, Dependabot, SBOM, supply chain", resource: "https://pypi.org/project/pip-audit/" },
        ]
      },
      {
        title: "Engineering Leadership",
        items: [
          { topic: "Code Review Excellence", detail: "Constructive feedback, review checklists, automation", resource: "https://google.github.io/eng-practices/review/" },
          { topic: "Technical Writing", detail: "ADRs, RFCs, runbooks, onboarding docs", resource: "https://developers.google.com/tech-writing" },
          { topic: "Mentoring", detail: "1:1s, pair programming, knowledge sharing, growth plans", resource: "https://staffeng.com/guides/" },
          { topic: "System Design Interviews", detail: "Whiteboarding, trade-off analysis, estimation", resource: "https://github.com/donnemartin/system-design-primer" },
        ]
      },
      {
        title: "Open Source & Community",
        items: [
          { topic: "Package Publishing", detail: "pyproject.toml, PyPI, semantic versioning, changelogs", resource: "https://packaging.python.org/" },
          { topic: "Contributing to OSS", detail: "Finding projects, PR etiquette, issue triage", resource: "https://opensource.guide/" },
          { topic: "Conference Talks", detail: "PyCon, EuroPython, local meetups, CFP process", resource: "https://us.pycon.org/" },
        ]
      }
    ]
  }
];

function ResourceLink({ url, children }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        color: "#00d4aa",
        fontSize: "11px",
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: "3px",
        marginTop: "4px",
        opacity: 0.85,
        fontFamily: "monospace",
      }}
    >
      {"-> Free Resource"}
    </a>
  );
}

export default function App() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (key) => {
    setExpandedItems(function(prev) {
      return Object.assign({}, prev, { [key]: !prev[key] });
    });
  };

  const phase = roadmapData[activePhase];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e8f0",
      fontFamily: "system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      <div style={{
        borderBottom: "1px solid #1e1e2e",
        padding: "28px 32px 20px",
        background: "linear-gradient(180deg, #0d0d18 0%, #0a0a0f 100%)",
      }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 28 }}>🐍</span>
            <h1 style={{
              margin: 0,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.5px",
              background: "linear-gradient(90deg, #00d4aa, #7c6fff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Senior Python Developer Roadmap
            </h1>
          </div>
          <p style={{ margin: 0, color: "#6b6b8a", fontSize: 13 }}>
            5-year structured path · All resources free · Click topics to explore
          </p>
        </div>
      </div>

      <div style={{
        borderBottom: "1px solid #1e1e2e",
        padding: "0 32px",
        background: "#0d0d18",
        overflowX: "auto",
      }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 2 }}>
          {roadmapData.map(function(p, i) {
            return (
              <button
                key={i}
                onClick={function() { setActivePhase(i); }}
                style={{
                  padding: "14px 18px",
                  background: "none",
                  border: "none",
                  borderBottom: activePhase === i ? ("2px solid " + p.color) : "2px solid transparent",
                  color: activePhase === i ? p.color : "#555570",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: activePhase === i ? 700 : 500,
                  whiteSpace: "nowrap",
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>{p.icon}</span>
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                  <span style={{ fontSize: 10, opacity: 0.6, fontWeight: 400 }}>{p.phase}</span>
                  <span>{p.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1, padding: "28px 32px", overflowY: "auto" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
            padding: "16px 20px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
          }}>
            <span style={{ fontSize: 36 }}>{phase.icon}</span>
            <div>
              <div style={{ fontSize: 11, color: phase.color, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 2 }}>
                {phase.phase} · {phase.duration}
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#f0f0fa" }}>{phase.title}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {phase.sections.map(function(section, si) {
              return (
                <div
                  key={si}
                  style={{
                    background: "#111118",
                    border: "1px solid #1e1e2e",
                    borderRadius: 12,
                    overflow: "hidden",
                  }}
                >
                  <div style={{
                    padding: "12px 16px",
                    borderBottom: "1px solid #1e1e2e",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}>
                    <div style={{ width: 3, height: 16, borderRadius: 2, background: phase.color }} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#c8c8e0" }}>{section.title}</span>
                    <span style={{
                      marginLeft: "auto",
                      fontSize: 10,
                      color: phase.color,
                      background: "rgba(255,255,255,0.06)",
                      padding: "2px 7px",
                      borderRadius: 10,
                      fontWeight: 600,
                    }}>
                      {section.items.length} topics
                    </span>
                  </div>
                  <div style={{ padding: "8px 0" }}>
                    {section.items.map(function(item, ii) {
                      var key = activePhase + "-" + si + "-" + ii;
                      var isOpen = expandedItems[key];
                      return (
                        <div key={ii}>
                          <button
                            onClick={function() { toggleItem(key); }}
                            style={{
                              width: "100%",
                              padding: "9px 16px",
                              background: isOpen ? "rgba(255,255,255,0.04)" : "none",
                              border: "none",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 8,
                              textAlign: "left",
                              fontFamily: "inherit",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <div style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: isOpen ? phase.color : "#333350",
                                flexShrink: 0,
                              }} />
                              <span style={{ fontSize: 13, color: isOpen ? "#f0f0fa" : "#9090b0", fontWeight: isOpen ? 600 : 400 }}>
                                {item.topic}
                              </span>
                            </div>
                            <span style={{ color: "#333350", fontSize: 12, flexShrink: 0 }}>
                              {isOpen ? "▲" : "▼"}
                            </span>
                          </button>
                          {isOpen && (
                            <div style={{ padding: "4px 16px 12px 30px" }}>
                              <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6b6b8a", lineHeight: 1.6 }}>
                                {item.detail}
                              </p>
                              <ResourceLink url={item.resource}>Free Resource</ResourceLink>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{
        borderTop: "1px solid #1e1e2e",
        padding: "12px 32px",
        background: "#0d0d18",
      }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#444460", marginRight: 4 }}>PROGRESS</span>
          {roadmapData.map(function(p, i) {
            return (
              <div
                key={i}
                onClick={function() { setActivePhase(i); }}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 2,
                  background: i <= activePhase ? p.color : "#1e1e2e",
                  cursor: "pointer",
                  opacity: i === activePhase ? 1 : 0.5,
                }}
                title={p.title}
              />
            );
          })}
          <span style={{ fontSize: 11, color: "#444460", marginLeft: 4 }}>
            {Math.round(((activePhase + 1) / roadmapData.length) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
