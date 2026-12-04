import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";

/* Admin panelinde bir kayıt değişince sitenin önbelleğini yeniler.
   Sadece geçerli bir Supabase oturum anahtarı gönderen (giriş yapmış) kullanıcı çağırabilir. */
export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return Response.json({ ok: false }, { status: 401 });

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return Response.json({ ok: false }, { status: 401 });

  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
