import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import {
  createCategory,
  createSkill,
  deleteCategory,
  deleteSkill,
} from "./actions";
import { FolderPlus, Layers, Plus, Trash2 } from "lucide-react";

type SkillRow = {
  id: string;
  name: string;
  category_id: string | null;
  published: boolean;
  display_order: number;
};

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  display_order: number;
};

const ACCENTS = [
  "border-l-accent",
  "border-l-cyan",
  "border-l-orange",
  "border-l-accent",
  "border-l-cyan",
  "border-l-orange",
  "border-l-accent",
  "border-l-cyan",
] as const;

function accentFor(index: number) {
  return ACCENTS[index % ACCENTS.length];
}

export default async function AdminSkillsPage() {
  const { supabase } = await requireAdmin();
  const [{ data: skills }, { data: categories }] = await Promise.all([
    supabase
      .from("skills")
      .select("id, name, category_id, published, display_order")
      .order("display_order")
      .order("name"),
    supabase
      .from("skill_categories")
      .select("id, name, slug, description, display_order")
      .order("display_order"),
  ]);

  const skillList = (skills ?? []) as SkillRow[];
  const categoryList = (categories ?? []) as CategoryRow[];

  const byCategory = new Map<string, SkillRow[]>();
  const uncategorized: SkillRow[] = [];

  for (const skill of skillList) {
    if (!skill.category_id) {
      uncategorized.push(skill);
      continue;
    }
    const bucket = byCategory.get(skill.category_id) ?? [];
    bucket.push(skill);
    byCategory.set(skill.category_id, bucket);
  }

  return (
    <div>
      <PageHeader
        title="Skills & Technologies"
        description="Resume-aligned inventory. Browse by category, chip-edit skills, or add a new lane."
      />

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Skills" value={skillList.length} />
        <Stat label="Categories" value={categoryList.length} />
        <Stat
          label="Published"
          value={skillList.filter((s) => s.published).length}
        />
        <Stat label="Uncategorized" value={uncategorized.length} />
      </div>

      {categoryList.length > 0 ? (
        <nav
          aria-label="Jump to category"
          className="sticky top-0 z-10 -mx-1 mb-8 overflow-x-auto border-y border-border bg-bg/90 px-1 py-3 backdrop-blur"
        >
          <ul className="flex min-w-max gap-2">
            {categoryList.map((cat, i) => (
              <li key={cat.id}>
                <a
                  href={`#cat-${cat.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-bg-elevated px-3 py-1.5 text-xs text-text-muted transition hover:border-border-strong hover:text-text"
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      i % 2 === 0 ? "bg-accent" : "bg-text-dim"
                    }`}
                  />
                  {cat.name}
                  <span className="font-mono text-[10px] text-text-dim">
                    {byCategory.get(cat.id)?.length ?? 0}
                  </span>
                </a>
              </li>
            ))}
            {uncategorized.length > 0 ? (
              <li>
                <a
                  href="#cat-uncategorized"
                  className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-3 py-1.5 text-xs text-text-dim hover:text-text"
                >
                  Uncategorized
                  <span className="font-mono text-[10px]">
                    {uncategorized.length}
                  </span>
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-2">
        {categoryList.map((cat, index) => (
          <CategoryBoard
            key={cat.id}
            category={cat}
            skills={byCategory.get(cat.id) ?? []}
            accent={accentFor(index)}
          />
        ))}

        {uncategorized.length > 0 ? (
          <section
            id="cat-uncategorized"
            className="scroll-mt-24 rounded-md border border-dashed border-border bg-bg-elevated/40 p-5 xl:col-span-2"
          >
            <header className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-dim">
                  Orphaned
                </p>
                <h2 className="text-lg font-semibold text-text">
                  Uncategorized
                </h2>
              </div>
              <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-text-muted">
                {uncategorized.length}
              </span>
            </header>
            <SkillChips skills={uncategorized} />
          </section>
        ) : null}
      </div>

      <details className="group mt-8 overflow-hidden rounded-md border border-border bg-bg-elevated open:border-accent/30">
        <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 text-sm font-medium text-text marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="flex size-8 items-center justify-center rounded-md border border-border bg-bg text-accent transition group-open:border-accent/40 group-open:bg-accent-dim">
            <FolderPlus className="size-4" />
          </span>
          <span className="flex-1">Add a new category</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-text-dim group-open:hidden">
            Expand
          </span>
        </summary>
        <form
          action={createCategory}
          className="grid gap-3 border-t border-border px-5 py-5 md:grid-cols-[1fr_1fr_auto]"
        >
          <input
            name="name"
            required
            placeholder="Category name"
            className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
          />
          <input
            name="description"
            placeholder="Short description (optional)"
            className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg"
          >
            Create category
          </button>
        </form>
      </details>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border bg-bg-elevated px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-text">
        {value}
      </p>
    </div>
  );
}

function CategoryBoard({
  category,
  skills,
  accent,
}: {
  category: CategoryRow;
  skills: SkillRow[];
  accent: string;
}) {
  return (
    <section
      id={`cat-${category.slug}`}
      className={`scroll-mt-24 rounded-md border border-border border-l-4 bg-bg-elevated ${accent}`}
    >
      <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Layers className="size-3.5 shrink-0 text-text-dim" />
            <h2 className="truncate text-base font-semibold text-text">
              {category.name}
            </h2>
          </div>
          {category.description ? (
            <p className="mt-1 text-xs text-text-muted">{category.description}</p>
          ) : (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
              {category.slug}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-xs tabular-nums text-text-muted">
            {skills.length}
          </span>
          <ConfirmDelete
            action={deleteCategory}
            fields={{ id: category.id }}
            itemName={category.name}
            title="Delete category?"
            description={`“${category.name}” will be removed. Skills in this lane become uncategorized.`}
            confirmLabel="Delete category"
            className="rounded-md p-1.5 text-text-dim transition hover:bg-danger/10 hover:text-danger"
          >
            <Trash2 className="size-3.5" />
          </ConfirmDelete>
        </div>
      </header>

      <div className="px-5 py-4">
        {skills.length > 0 ? (
          <SkillChips skills={skills} />
        ) : (
          <p className="rounded-md border border-dashed border-border px-3 py-6 text-center text-xs text-text-dim">
            No skills in this lane yet
          </p>
        )}
      </div>

      <form
        action={createSkill}
        className="flex flex-col gap-2 border-t border-border bg-bg/40 px-5 py-3 sm:flex-row sm:items-center"
      >
        <input type="hidden" name="category_id" value={category.id} />
        <div className="relative min-w-0 flex-1">
          <Plus className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-text-dim" />
          <input
            name="name"
            required
            placeholder={`Add to ${category.name}…`}
            className="focus-ring w-full rounded-md border border-border bg-bg py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <button
          type="submit"
          className="shrink-0 rounded-md border border-border px-3 py-2 text-xs font-medium text-text-muted transition hover:border-accent/40 hover:text-text"
        >
          Add skill
        </button>
      </form>
    </section>
  );
}

function SkillChips({ skills }: { skills: SkillRow[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill.id}
          className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-bg py-1 pl-3 pr-1 text-sm text-text transition hover:border-border-strong"
        >
          <span className="truncate">{skill.name}</span>
          {!skill.published ? (
            <span className="font-mono text-[9px] uppercase text-orange">
              hide
            </span>
          ) : null}
          <ConfirmDelete
            action={deleteSkill}
            fields={{ id: skill.id }}
            itemName={skill.name}
            title="Remove skill?"
            confirmLabel="Remove"
            className="rounded-full p-1 text-text-dim opacity-50 transition hover:bg-danger/15 hover:text-danger group-hover:opacity-100"
          >
            <Trash2 className="size-3" />
          </ConfirmDelete>
        </li>
      ))}
    </ul>
  );
}
