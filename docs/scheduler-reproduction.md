# Thread Scheduling reproduction

[Download the source, data and plot scripts](../public/projects/evidence/scheduler-study.zip). Unpack the archive and run the following commands in the scheduler-study directory on Linux with a C++17 compiler, pthreads, Make and Python 3.

```sh
make
make test
python3 study.py dispatches.csv
python3 study.py fresh.csv --record
```

The recorded data came from Ubuntu 26.04 under WSL with GCC 15.2 and C++17, using -O2 and -D_GLIBCXX_ASSERTIONS. The archive contains the measured quantum log, the revised source and a Python verifier that reconstructs the ready set for each scheduling decision. The README describes the fields and how to render the three SVG figures from the supplied data with Matplotlib.

## Original version

The [original 2023 project](https://github.com/iankuys/Thread-Scheduling/tree/3cf8d974901b25e56a2bb20857bc4274d49bed03) was built with its Makefile. Running the unchanged program in modes 1 and 2 reproduced a vector bounds assertion in both priority schedulers. The older [FIFO plot](../public/projects/evidence/scheduler-fifo-trace.svg) records the second T0 job ending at 2,903 ms against its 2,000 ms deadline. The original retired T0 after the miss. These earlier runs are excluded from the comparison.

## Revised simulator

The dispatcher owns the ready queue and checks for an empty queue before selection. Each job records its release, absolute deadline and remaining work. FIFO uses queue order. EDF chooses the earliest absolute deadline and RM chooses the shortest period. A priority tie favors the incumbent, then earlier queue position. Simultaneous releases enter in thread ID order. A mutex and predicate-checked condition variables let a single worker simulate 100 ms of service before the next decision. The dispatcher uses a steady clock and admits all jobs released during the previous quantum.

The comparison admits all 23 jobs in a 12-second release cycle and drains the queue even after a miss. Each job uses its original service time and period. The second condition reduces T3’s relative deadline from 6 s to 2 s while retaining its 6 s period. For each condition, the policy order rotates across three trials. Only one measured policy runs at a time. The two cases, three policies and three trials yield 414 completions and 1,872 recorded quanta.

| Relative deadline for T3 | FIFO misses | EDF misses | RM misses |
| --- | ---: | ---: | ---: |
| 6 s | 6 / 69 | 0 / 69 | 0 / 69 |
| 2 s | 9 / 69 | 0 / 69 | 3 / 69 |

The archived 50 ms tolerance applies to both conditions. Removing the tolerance yields the same counts in these runs. EDF and RM selected the same jobs at every decision in the original workload. In the short-deadline condition RM missed only T3’s first job in each trial.

Figures 1 and 3 show the first baseline trial. Figure 2 shows T3’s first job in the first short-deadline trial and aggregates all trials in its table. Bars merge consecutive quanta of a single job. The dispatcher assigns quanta on one simulated processor. Sleep timing, logging, host load and wake-up delays influence elapsed times. The counts describe the recorded runs and establish no general guarantee for a policy.
