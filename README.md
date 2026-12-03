# lander-formula

[Lander's formula][1] for one-repetition maximum.

## Example

```javascript
import { lander } from 'lander-formula';

lander(100, 6);
// => 117.27093643891793
```

## Installation

```bash
$ npm install lander-formula
```

## API

```javascript
import { lander } from 'lander-formula';
```

### `lander(weight: number, reps: number)`

Given _Number_ `weight` and _Number_ `reps`, returns the one-repetition maximum
according to Lander's formula as a _Number_.

   [1]: https://en.wikipedia.org/wiki/One-repetition_maximum#Lander
