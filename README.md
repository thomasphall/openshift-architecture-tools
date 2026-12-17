# OpenShift Virtualization & Platform Planning Kit

Seven browser-based planning calculators for OpenShift Virtualization and platform design, packaged as one kit that Red Hat Solutions Architects can run with customers. Everything runs offline in the browser: VM spare capacity, VMware migration wave, VMware to OpenShift sizing, live migration bandwidth, GPU capacity, OpenShift upgrade window and AI inference cost.

Run them live on the blog at [thomasphall.github.io/tools](https://thomasphall.github.io/tools/), or clone this repository and open `index.html` on a laptop with no network (see [Run offline](#run-offline)).

## What this proves

That common OpenShift planning questions can be worked out offline from measured inputs: seven browser calculators (VM spare capacity, VMware migration wave, VMware to OpenShift sizing, live migration bandwidth, GPU capacity, OpenShift upgrade window and AI inference cost) that run by opening `index.html`, with Node.js tests for the formulas.

```mermaid
flowchart TD
  A[Measured inputs] --> B[Local calculation]
  B --> C[Estimate and assumptions]
```

## The seven calculators

| # | Calculator | Question it answers | Where it lives |
|---|---|---|---|
| 1 | VM spare capacity | Can this cluster absorb growth and still run with workers in maintenance or failed? | Repo `index.html` (lower section); live in the [spare capacity guide](https://thomasphall.github.io/posts/openshift-virtualization-spare-capacity/#try-the-capacity-calculator) |
| 2 | VMware migration wave | How many VMs can cut over in one maintenance window? | Repo `index.html` dropdown; live on [Tools & Calculators](https://thomasphall.github.io/tools/) |
| 3 | VMware to OpenShift sizing | What is the minimum worker count for a VM inventory? | Repo `index.html` dropdown; live on [Tools & Calculators](https://thomasphall.github.io/tools/) |
| 4 | Live migration bandwidth | What link speed do concurrent live migrations need? | Repo `index.html` dropdown; live on [Tools & Calculators](https://thomasphall.github.io/tools/) |
| 5 | GPU capacity | How many GPUs and GPU hosts does a serving configuration need? | Repo `index.html` dropdown; live on [Tools & Calculators](https://thomasphall.github.io/tools/) |
| 6 | OpenShift upgrade window | Does one upgrade hop fit the maintenance window? | Repo `index.html` dropdown; live on [Tools & Calculators](https://thomasphall.github.io/tools/) |
| 7 | AI inference cost | What do token charges add up to for a given traffic profile? | Repo `index.html` dropdown; live on [Tools & Calculators](https://thomasphall.github.io/tools/) |

The six dropdown calculators each have a **Download estimate** button that saves the inputs, results and assumptions as a text file. The live pages use the same calculator code as this repository.

## Customer engagement workflow

```mermaid
flowchart LR
  D[1 Discovery] --> S[2 Sizing and cost]
  S --> M[3 Migration wave planning]
  M --> A[4 Storage, network and GPU architecture]
  A --> O[Day-2 operations]
```

| Stage | Calculators | What the customer decides |
|---|---|---|
| 1. Discovery | VM spare capacity (if OpenShift already runs VMs); collect inputs for the others | Whether the current cluster has headroom, and which measurements are missing |
| 2. Sizing and cost | VMware to OpenShift sizing; VM spare capacity; AI inference cost | Target worker count and hardware profile; token-cost range for AI services |
| 3. Migration wave planning | VMware migration wave; Live migration bandwidth | VMs per wave, parallel cutovers, window length, warm-migration network |
| 4. Storage, network and GPU architecture | Live migration bandwidth; GPU capacity | Migration network sizing; GPU host count and layout |
| Day-2 operations | OpenShift upgrade window; VM spare capacity | Maintenance window length and upgrade batch size |

The kit has no dedicated storage or total-cost-of-ownership calculator. Storage sizing (for example OpenShift Data Foundation) and platform cost comparisons are handled outside these tools; the [worked examples](examples/) show where they fit in the conversation and list the storage inputs to collect.

## How Red Hat SAs can use this with customers

1. **Before the meeting:** send the customer the input list for the stage you plan to cover (see the [SA customer guide](docs/sa-customer-guide.md)). An RVTools export covers most sizing and wave inputs.
2. **In the meeting:** open the live tool or a local copy, replace the sample values with the customer's measurements, and change one assumption at a time (for example vCPU-per-core ratio or parallel cutovers) so the customer sees what drives the result.
3. **After the meeting:** use **Download estimate** on each dropdown calculator to attach inputs, results and assumptions to the follow-up notes. For VM spare capacity, record the results table in your notes.
4. **Reuse:** start from the closest [worked example](examples/) and swap in the customer's numbers. The examples are illustrative, not customer data.

Results are planning estimates. Each calculator lists its assumptions under "How this estimate works"; validate placement, performance, storage and support requirements separately before a design is finalized.

## Kit contents

| Path | Purpose |
|---|---|
| [`index.html`](index.html) | All seven calculators in one page (unchanged entry point) |
| [`docs/sa-customer-guide.md`](docs/sa-customer-guide.md) | Customer discovery and workshop field guide for SAs |
| [`examples/`](examples/) | Three illustrative scenarios with inputs and outputs |
| [`docs/offline-run.md`](docs/offline-run.md) | Tested commands for running the kit offline or air-gapped |
| [`tools/`](tools/) | Node.js tests for the calculator formulas |
| [`assets/`](assets/) | Calculator JavaScript and CSS |

## Run the example

Open `index.html` directly in a browser. No server is required. Use Node.js 18+ for the tests. Replace the example values with measurements before a design review.

```sh
node tools/test-planners.cjs && node tools/test-vm-capacity.cjs
```

![Example run](example.png)

### Run offline

Tested on Linux with Google Chrome (headless), Node.js 24 and Python 3.13:

```sh
git clone https://github.com/thomasphall/openshift-architecture-tools.git
cd openshift-architecture-tools
# Option 1: open index.html directly (double-click, or from a terminal)
google-chrome index.html        # macOS: open index.html
# Option 2: serve the folder locally, then browse to http://localhost:8000/
python3 -m http.server 8000
```

The calculators load only local files and send no data anywhere. Full details and checks are in [docs/offline-run.md](docs/offline-run.md).

[Field guide](https://thomasphall.github.io/posts/openshift-virtualization-spare-capacity/) · [Thomas Hall](https://github.com/thomasphall) · [All calculators on the blog](https://thomasphall.github.io/tools/)

Personal project. Linked articles and excerpts by Thomas Hall are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## License

Code in this repository is licensed under the [Apache License 2.0](LICENSE).
