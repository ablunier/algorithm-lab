import type { VariantMeta } from "./types.ts";

// Some runtimes (e.g. Bun 1.4.5) don't define Symbol.metadata yet; without it
// decorator metadata is never attached to the class. Must run before any
// decorated class is defined.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(Symbol as any).metadata ??= Symbol.for("Symbol.metadata");

const VARIANT_METAS_KEY = "variantMetas";

export function variant(meta: VariantMeta) {
  return function (
    _target: unknown,
    context: ClassMethodDecoratorContext,
  ): void {
    context.metadata[VARIANT_METAS_KEY] ??= [];
    (context.metadata[VARIANT_METAS_KEY] as VariantMeta[]).push(meta);
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function variantMetas(cls: new (...args: any[]) => any): VariantMeta[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const metadata = (cls as any)[Symbol.metadata];
  return (metadata?.[VARIANT_METAS_KEY] as VariantMeta[] | undefined) ?? [];
}
