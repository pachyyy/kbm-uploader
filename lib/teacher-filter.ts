/**
 * SIDIA's pendidik_id dropdown labels people "NAME - Jabatan". Anyone labelled
 * "Lainnya" (other) isn't a class teacher, so this app leaves them out
 * everywhere: they need no class group and no reports are drafted for them.
 */
export function isLainnya(label: string): boolean {
  return /\blainnya\b/i.test(label);
}
