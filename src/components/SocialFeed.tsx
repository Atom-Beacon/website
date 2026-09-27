import { useEffect, useState } from "react";
import { ExternalLink, MessageCircle } from "lucide-react";
import type { SocialAccount, SocialPlatform } from "@/data/companies";

const LABELS: Record<SocialPlatform, string> = {
  bluesky: "Bluesky", mastodon: "Mastodon", x: "X (Twitter)", linkedin: "LinkedIn",
  youtube: "YouTube", facebook: "Facebook", instagram: "Instagram", threads: "Threads",
};

const FETCHABLE: SocialPlatform[] = ["bluesky", "mastodon"];

interface Post { text: string; date: string; url: string }

async function fetchLatest(a: SocialAccount): Promise<Post | null> {
  if (a.platform === "bluesky") {
    const r = await fetch(`https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=${encodeURIComponent(a.handle)}&limit=1&filter=posts_no_replies`);
    if (!r.ok) return null;
    const p = (await r.json()).feed?.[0]?.post;
    if (!p) return null;
    const id = p.uri.split("/").pop();
    return { text: p.record?.text ?? "", date: p.record?.createdAt ?? p.indexedAt, url: `https://bsky.app/profile/${p.author.handle}/post/${id}` };
  }
  if (a.platform === "mastodon") {
    const [user, instance] = a.handle.replace(/^@/, "").split("@");
    if (!instance) return null;
    const lr = await fetch(`https://${instance}/api/v1/accounts/lookup?acct=${encodeURIComponent(user)}`);
    if (!lr.ok) return null;
    const { id } = await lr.json();
    const sr = await fetch(`https://${instance}/api/v1/accounts/${id}/statuses?limit=1&exclude_replies=true&exclude_reblogs=true`);
    if (!sr.ok) return null;
    const s = (await sr.json())[0];
    if (!s) return null;
    const text = new DOMParser().parseFromString(s.content, "text/html").body.textContent ?? "";
    return { text, date: s.created_at, url: s.url };
  }
  return null;
}

const SocialItem = ({ account }: { account: SocialAccount }) => {
  const canFetch = FETCHABLE.includes(account.platform);
  const [post, setPost] = useState<Post | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">(canFetch ? "loading" : "idle");

  useEffect(() => {
    if (!canFetch) return;
    let alive = true;
    fetchLatest(account)
      .then((p) => { if (alive) { setPost(p); setState(p ? "done" : "error"); } })
      .catch(() => alive && setState("error"));
    return () => { alive = false; };
  }, [account, canFetch]);

  return (
    <li className="rounded-md border border-border p-3">
      <a href={account.url} target="_blank" rel="noopener noreferrer"
        className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1">
        {LABELS[account.platform]} · {account.handle} <ExternalLink className="h-3 w-3" />
      </a>
      {state === "loading" && <p className="text-xs text-muted-foreground mt-2">Loading latest post…</p>}
      {state === "error" && <p className="text-xs text-muted-foreground mt-2">Latest post unavailable — visit the profile.</p>}
      {state === "done" && post && (
        <a href={post.url} target="_blank" rel="noopener noreferrer" className="block mt-2 group">
          <p className="text-sm text-foreground leading-relaxed line-clamp-4 group-hover:underline">{post.text}</p>
          <p className="text-xs text-muted-foreground mt-1">{new Date(post.date).toLocaleDateString()}</p>
        </a>
      )}
    </li>
  );
};

const SocialFeed = ({ accounts }: { accounts?: SocialAccount[] }) => {
  if (!accounts?.length) return null;
  return (
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1">
        <MessageCircle className="h-4 w-4 text-primary" /> Social Media
      </h3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {accounts.map((a) => <SocialItem key={a.url} account={a} />)}
      </ul>
    </div>
  );
};

export default SocialFeed;
