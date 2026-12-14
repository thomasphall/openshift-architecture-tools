# OpenShift architecture calculators

Run seven browser-based planning tools offline for VM sizing, maintenance, migration, GPUs, upgrades and inference costs.

```mermaid
flowchart TD
  A[Measured inputs] --> B[Local calculation]
  B --> C[Estimate and assumptions]
```

## Run the example

Open index.html directly in a browser. No server is required. Use Node.js 18+ for the tests. Replace the example values with measurements before a design review.

```sh
node tools/test-planners.cjs && node tools/test-vm-capacity.cjs
```

![Example run](example.png)

[Field guide](https://thomasphall.github.io/posts/openshift-virtualization-spare-capacity/) · [Thomas Hall](https://github.com/thomasphall)

Personal project. Linked articles and excerpts by Thomas Hall are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
