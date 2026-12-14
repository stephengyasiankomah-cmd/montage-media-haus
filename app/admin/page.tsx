"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Project = { id: number; title: string; category: string };

export default function Admin() {
  const client = supabase;
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [user, setUser] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [status, setStatus] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photography");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");

  async function loadProjects() {
    if (!client) return;
    const { data, error } = await client.from("projects").select("id,title,category").order("created_at", { ascending: false });
    if (error) setStatus(error.message);
    else setProjects(data ?? []);
  }

  async function verifyAdmin(userId: string) {
    if (!client) return;
    const { data, error } = await client.from("profiles").select("role").eq("id", userId).maybeSingle();
    const allowed = !error && data?.role === "admin";
    setIsAdmin(allowed);
    if (allowed) await loadProjects();
    else if (error) setStatus(error.message);
  }

  useEffect(() => {
    if (!client) return;
    client.auth.getSession().then(({ data }) => {
      const current = data.session?.user;
      setUser(current?.email ?? null);
      if (current) void verifyAdmin(current.id);
      else setIsAdmin(false);
    });
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      const current = session?.user;
      setUser(current?.email ?? null);
      setIsAdmin(current ? null : false);
      if (current) void verifyAdmin(current.id);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client) return;
    const { error } = await client.auth.signInWithPassword({ email, password: pass });
    setStatus(error?.message ?? "Sign-in submitted. Checking administrator access…");
  }

  async function addProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client || !isAdmin) return;
    const { error } = await client.from("projects").insert({ title, category, description: desc, image_url: image });
    setStatus(error?.message ?? "Project added successfully.");
    if (!error) {
      setTitle("");
      setDesc("");
      setImage("");
      await loadProjects();
    }
  }

  async function deleteProject(id: number) {
    if (!client || !isAdmin || !window.confirm("Delete this project?")) return;
    const { error } = await client.from("projects").delete().eq("id", id);
    setStatus(error?.message ?? "Project deleted.");
    if (!error) await loadProjects();
  }

  if (!client) return <main className="admin"><div className="adminbox">
    <h1>Admin setup required</h1>
    <p>Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, then redeploy.</p>
    <Link href="/">Return to website</Link>
  </div></main>;

  if (!user) return <main className="admin"><form className="adminbox" onSubmit={login}>
    <h1>Administrator login</h1>
    <input type="email" placeholder="Admin email" value={email} onChange={event => setEmail(event.target.value)} required />
    <input type="password" placeholder="Password" value={pass} onChange={event => setPass(event.target.value)} required />
    <button type="submit">Sign in</button>
    <p>{status}</p>
    <small>Admin accounts must be created in Supabase Authentication and explicitly assigned the admin role.</small>
  </form></main>;

  if (isAdmin === null) return <main className="admin"><div className="adminbox"><h1>Checking administrator access…</h1></div></main>;

  if (!isAdmin) return <main className="admin"><div className="adminbox">
    <h1>Access not authorised</h1>
    <p>This account does not have the Montage Media Haus administrator role.</p>
    <button onClick={() => void client.auth.signOut()}>Sign out</button>
  </div></main>;

  return <main className="admin"><div className="wrap">
    <h1>Montage Media Haus · Admin</h1>
    <p>Signed in as {user}</p>
    <button onClick={() => void client.auth.signOut()}>Sign out</button>
    <h2>Add portfolio project</h2>
    <form className="adminbox" onSubmit={addProject}>
      <input placeholder="Project title" value={title} onChange={event => setTitle(event.target.value)} required />
      <select value={category} onChange={event => setCategory(event.target.value)}>
        {["Photography", "Videography", "Livestreaming", "Graphic Design", "Corporate", "Events"].map(item => <option key={item}>{item}</option>)}
      </select>
      <input placeholder="Image URL" value={image} onChange={event => setImage(event.target.value)} />
      <textarea placeholder="Description" value={desc} onChange={event => setDesc(event.target.value)} />
      <button type="submit">Add project</button>
    </form>
    <p role="status">{status}</p>
    <h2>Portfolio projects ({projects.length})</h2>
    <table className="table"><thead><tr><th>Project</th><th>Category</th><th>Action</th></tr></thead>
      <tbody>{projects.map(project => <tr key={project.id}><td>{project.title}</td><td>{project.category}</td><td><button onClick={() => void deleteProject(project.id)}>Delete</button></td></tr>)}</tbody>
    </table>
  </div></main>;
}
