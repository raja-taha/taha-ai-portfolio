import { revalidatePath, revalidateTag } from "next/cache";

/** Bust public CMS data cache + listed paths after admin writes. */
export function revalidateCms(...paths: string[]) {
  // Next 16 requires a cacheLife profile / expire config as the 2nd arg
  revalidateTag("cms", { expire: 0 });
  for (const path of paths) {
    revalidatePath(path);
  }
}
