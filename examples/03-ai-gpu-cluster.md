# Example scenario C: AI/GPU cluster sizing

> **Illustrative example only.** The model sizes, GPU profiles, traffic and prices below are made-up sample values chosen to show how the calculators work. They are not data from any customer or vendor price list. Results were produced with the calculator formulas in this repository.

## Situation

A fictional team wants to serve AI models on OpenShift AI. It needs to estimate GPU hosts, compare token costs for two serving options, and plan GPU node upgrades.

## Step 1: GPU hosts (GPU capacity)

| Input | 8 replicas, 38 GiB each | 16 replicas, 70 GiB each, 2 GPUs | 4 replicas, 150 GiB each, 2 GPUs | 8 replicas, 2 per GPU |
|---|---|---|---|---|
| Serving replicas | 8 | 16 | 4 | 8 |
| Peak GiB per replica | 38 | 70 | 150 | 38 |
| Usable GiB per GPU | 80 | 80 | 80 | 80 |
| GPUs per replica | 1 | 2 | 2 | 1 |
| Allowed replicas per GPU group | 1 | 1 | 1 | 2 |
| GPUs per host | 8 | 8 | 8 | 8 |
| Spare hosts | 1 | 1 | 1 | 1 |
| **Hosts including spares** | **2** | **5** | **2** | **2** |
| Active GPUs needed | 8 | 32 | 8 | 4 |
| Replicas per group | 1 | 1 | 1 | 2 |
| Total GPUs installed | 16 | 40 | 16 | 16 |

**Decision:** the 16-replica, 70 GiB model needs 5 hosts including one spare. Sharing two replicas per GPU halves active GPUs for the small model, but only if a benchmark confirms the shared configuration meets latency targets.

## Step 2: Token cost comparison (AI inference cost)

| Input | Option 1 | Option 2 |
|---|---|---|
| Requests per day | 20,000 | 20,000 |
| Input tokens per request | 1,500 | 1,500 |
| Output tokens per request | 350 | 350 |
| USD per million input tokens | 2.00 | 0.50 |
| USD per million output tokens | 8.00 | 1.50 |
| Days | 30 | 30 |
| **Period cost** | **$3,480.00** | **$765.00** |
| Daily cost | $116.00 | $25.50 |
| Input cost | $1,800.00 | $450.00 |
| Output cost | $1,680.00 | $315.00 |

**Decision:** token charges differ by about $2,700 per 30 days between the two illustrative price sets. This covers token charges only; hosting, GPU hardware, tools and fees are excluded, so compare against the self-hosted GPU cost from Step 1 separately.

## Step 3: GPU node upgrades (OpenShift upgrade window)

| Input | Value |
|---|---|
| Workers in pool / per batch | 6 / 1 |
| Minutes per batch (drain, reboot, GPU driver) | 30 |
| Control plane and operators / Validation / Reserve (min) | 60 / 20 / 30 |
| Window (min) | 240 |

| Result | Value |
|---|---|
| Planned duration | 290 min |
| Worker batches | 6 |
| Window shortfall | 50 min |

**Decision:** upgrading one GPU node at a time does not fit a 4-hour window. Options include a longer window, upgrading two nodes per batch if capacity allows, or splitting the pool across windows.

## Related reading

- [Tools & Calculators](https://thomasphall.github.io/tools/) links a measured inference benchmark to compare against estimates.
