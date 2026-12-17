# OpenShift architecture calculators

Run seven browser-based planning tools offline for VM sizing, maintenance, migration, GPUs, upgrades and inference costs.

## What this proves

That common OpenShift planning questions can be worked out offline from measured inputs: seven browser calculators (VM spare capacity, VMware migration wave, VMware to OpenShift sizing, live migration bandwidth, GPU capacity, OpenShift upgrade window and AI inference cost) that run by opening `index.html`, with Node.js tests for the formulas.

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

[Field guide](https://thomasphall.github.io/posts/openshift-virtualization-spare-capacity/) · [Thomas Hall](https://github.com/thomasphall) · [All calculators on the blog](https://thomasphall.github.io/tools/)

Personal project. Linked articles and excerpts by Thomas Hall are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## License

Code in this repository is licensed under the [Apache License 2.0](LICENSE).
