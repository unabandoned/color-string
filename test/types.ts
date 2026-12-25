import {expectTypeOf} from 'expect-type';
import colorString, {type Model} from '../index.js';

type GetColorResult = {model: Model; value: number[]} | null;
type GetSpecificTypeResult = number[] | null;

type ToColorResult = string | null;

expectTypeOf(colorString.get('#FFF')).toEqualTypeOf<GetColorResult>();
expectTypeOf(colorString.get('#FFFA')).toEqualTypeOf<GetColorResult>();
expectTypeOf(colorString.get('hsl(360, 100%, 50%)')).toEqualTypeOf<GetColorResult>();
expectTypeOf(colorString.get('hsl(360 100% 50%)')).toEqualTypeOf<GetColorResult>();
expectTypeOf(colorString.get('hwb(60, 3%, 60%)')).toEqualTypeOf<GetColorResult>();

expectTypeOf(colorString.get.rgb('#FFF')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('blue')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('#FFF')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('blue')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('rgba(200, 60, 60, 0.3)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('rgba(200 60 60 / 0.3)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('rgba(200 60 60 / 30%)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('rgb(200, 200, 200)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.rgb('rgb(200 200 200)')).toEqualTypeOf<GetSpecificTypeResult>();

expectTypeOf(colorString.get.hsl('hsl(360, 100%, 50%)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.hsl('hsl(360 100% 50%)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.hsl('hsla(360, 60%, 50%, 0.4)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.hsl('hsl(360 60% 50% / 0.4)')).toEqualTypeOf<GetSpecificTypeResult>();

expectTypeOf(colorString.get.hwb('hwb(60, 3%, 60%)')).toEqualTypeOf<GetSpecificTypeResult>();
expectTypeOf(colorString.get.hwb('hwb(60, 3%, 60%, 0.6)')).toEqualTypeOf<GetSpecificTypeResult>();

expectTypeOf(colorString.get.rgb('invalid color string')).toEqualTypeOf<GetSpecificTypeResult>();

expectTypeOf(colorString.to.hex(255, 255, 255)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.hex(0, 0, 255, 0.4)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.hex(0, 0, 255, 0.4)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.rgb(255, 255, 255)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.rgb(0, 0, 255, 0.4)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.rgb(0, 0, 255, 0.4)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.rgb.percent(0, 0, 255)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.keyword(255, 255, 0)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.hsl(360, 100, 100)).toEqualTypeOf<ToColorResult>();
expectTypeOf(colorString.to.hwb(50, 3, 15)).toEqualTypeOf<ToColorResult>();
