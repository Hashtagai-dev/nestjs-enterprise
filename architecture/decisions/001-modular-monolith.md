# 001: Modular monolith first

Start as one deployable with strict module boundaries. Enforce boundaries with lint rules
(`eslint-plugin-boundaries` or `dependency-cruiser`): `modules/x/**` can import only
`modules/y/index.ts` and `shared/**`. Extract a service only when a module needs independent
scaling, deployment or ownership.
