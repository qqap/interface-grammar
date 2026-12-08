# Motion spec — reading list

```
verb:            move Placement
trigger:         drop on shelf
responds:        placement x/y, shelf counter
interruptible:   yes - escape returns placement to origin
redirectable:    yes - another shelf under the pointer retargets mid-drag
settle state:    settled on hovered shelf
reverse:         move Placement back
reduce-motion:   instant snap, counter updates with no tween
```

```
verb:            finish Book
trigger:         checkbox tick
responds:        row height, shelf inset
interruptible:   no - completes in 180 ms
redirectable:    n/a
settle state:    finished shelf row
reverse:         reopen, row re-expands along the same path
reduce-motion:   no height tween
```

```
verb:            delete Book
trigger:         menu confirm
responds:        row collapse, undo toast
interruptible:   yes - undo within 10 s
redirectable:    no
settle state:    removed from view
reverse:         undo restores in place
reduce-motion:   toast without slide
```
