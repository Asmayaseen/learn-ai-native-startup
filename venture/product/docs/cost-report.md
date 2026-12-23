# Cost Report — 50 Synthetic Jobs vs. Step 13 Model

| Metric | Step 13 Paper Model | Step 18 Measured / Simulated (50 Jobs) | Difference |
| :--- | :---: | :---: | :--- |
| Model calls per monthly job | `~$0.47` | `~$0.49` | `+$0.02` (extra exception prompt tokens) |
| Runtime per job (Workers + Neon) | `~$0.25` | `~$0.18` | `-$0.07` (DO hibernation waits at $0) |
| Human review (est. 30 min @ $25/hr) | `~$12.50` | `~$12.50` (pending live pilot timing) | `$0.00` (still biggest driver) |
| **Total direct cost per job** | **`~$13.22`** | **`~$13.17`** | **`-$0.05`** |

## Takeaway
Model and runtime remain under `$1` per monthly close; human review minutes remain the primary lever to measure and reduce during live pilots.