# Motion spec

One block per verb. A verb without a block ships unmoving or does not ship.

```
verb:            <verb + object>
trigger:         <event>
responds:        <properties that animate>
interruptible:   yes/no - what input cancels it
redirectable:    yes/no - what new input retargets it mid-flight
settle state:    <state the transition lands in>
reverse:         <inverse transition>
reduce-motion:   <substitute>
```

Rules: nothing animates without an interrupt path; no transition longer than 400 ms without a visible reason; springs over curves for anything the user drags.
