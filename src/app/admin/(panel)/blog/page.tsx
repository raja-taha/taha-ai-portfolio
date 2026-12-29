import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { createBlogPost, deleteBlogPost } from "./actions";

export default async function AdminBlogPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .order("updated_at", { ascending: false });

  return (
    <div>
      <PageHeader title="Blog / Insights" />
      <form action={createBlogPost} className="mb-6 grid gap-3 rounded-md border border-border bg-bg-elevated p-5">
        <input name="title" required placeholder="Article title" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <textarea name="excerpt" rows={2} placeholder="Excerpt" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <textarea name="content" rows={6} placeholder="Content (markdown/HTML)" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <select name="status" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        <button type="submit" className="w-fit rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">Create article</button>
      </form>
      <ul className="space-y-2">
        {(data ?? []).map((post) => (
          <li key={post.id} className="flex items-center justify-between rounded-md border border-border px-4 py-3">
            <div>
              <p className="font-medium">{post.title}</p>
              <div className="mt-1"><StatusBadge status={post.status} /></div>
            </div>
            <ConfirmDelete
              action={deleteBlogPost}
              fields={{ id: post.id }}
              itemName={post.title}
            />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-text-dim">
        Public blog route can be added later; CMS storage and publishing are ready.{" "}
        <Link href="/admin" className="text-accent">Back to overview</Link>
      </p>
    </div>
  );
}
