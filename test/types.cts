import {expectTypeOf} from 'expect-type';
import colorString = require('../index.cjs');

expectTypeOf(colorString.get.rgb('blue')).toEqualTypeOf<number[] | null>();
expectTypeOf<colorString.Model>().toEqualTypeOf<'rgb' | 'hsl' | 'hwb'>();
expectTypeOf(colorString.to.hex([1, 2, 3])).toEqualTypeOf<string | null>();
expectTypeOf(colorString.to.rgb([1, 2, 3])).toEqualTypeOf<string | null>();
