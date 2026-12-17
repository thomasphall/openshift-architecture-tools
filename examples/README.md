# Worked example scenarios

Three illustrative scenarios that show how to combine the kit's calculators across a customer engagement. **All three use made-up sample values. None of them is customer data.** Every result was produced with the calculator formulas in this repository and can be reproduced by entering the listed inputs.

| Scenario | Engagement focus | Calculators used |
|---|---|---|
| [A. Mid-size 250-VM VMware exit](01-midsize-250-vm-vmware-exit.md) | Sizing, spare capacity, waves, migration network, upgrades | VMware to OpenShift sizing, VM spare capacity, VMware migration wave, Live migration bandwidth, OpenShift upgrade window |
| [B. Enterprise 1,000-VM virtualization with ODF](02-enterprise-1000-vm-odf.md) | Large sizing, migration load, big waves, upgrade batching, storage follow-up | VMware to OpenShift sizing, VM spare capacity, VMware migration wave, Live migration bandwidth, OpenShift upgrade window |
| [C. AI/GPU cluster sizing](03-ai-gpu-cluster.md) | GPU hosts, token cost comparison, GPU node upgrades | GPU capacity, AI inference cost, OpenShift upgrade window |

To reuse a scenario, open [`index.html`](../index.html) or the [live tools page](https://thomasphall.github.io/tools/), select the calculator, and replace the example inputs with the customer's measurements.

The kit has no dedicated storage or total-cost-of-ownership calculator; scenarios A and B list the storage inputs to collect for a separate sizing exercise.
