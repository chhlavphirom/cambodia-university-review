

"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type University = {
  id: number;
  name: string;
  shortName: string;
  location: string;
  foundingYear: number | null;
  type: string;
  description?: string;
  website?: string | null;
  tuitionFee?: string | null;
  majors?: string[];
  admissionRequirements?: string[];
  contactEmail?: string | null;
  contactPhone?: string | null;
};


const emptyForm = {
  name: "",
  shortName: "",
  location: "",
  foundingYear: "",
  type: "PRIVATE",
  description: "",
  website: "",
  tuitionFee: "",
  majors: "",
  admissionRequirements: "",
  contactEmail: "",
  contactPhone: "",
};

export default function AdminUniversitiesPage() {
  const router = useRouter();

  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState(emptyForm);
  const [editForm, setEditForm] = useState(emptyForm);

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState(""); 

  async function loadUniversities() {
    const response = await fetch("/api/universities");

    if (!response.ok) {
      throw new Error("Failed to load universities.");
    }

    setUniversities(await response.json());
  }

  useEffect(() => {
    async function initialize() {
      try {
        const response = await fetch("/api/me");
        const data = await response.json();

        if (!response.ok || !data.user) {
          router.replace("/login");
          return;
        }

        if (data.user.role !== "ADMIN") {
          router.replace("/");
          return;
        }

        await loadUniversities();
      } catch {
        setError("Unable to load universities.");
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [router]);


async function handleAdd(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setSaving(true);
  setMessage("");
  setError("");

  try {
    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("shortName", form.shortName);
    formData.append("location", form.location);
    formData.append("type", form.type);
    formData.append("description", form.description);
    formData.append("foundingYear", form.foundingYear);
    formData.append("website", form.website);
    formData.append("tuitionFee", form.tuitionFee);
    formData.append("majors", form.majors);
    formData.append("admissionRequirements", form.admissionRequirements);
    formData.append("contactEmail", form.contactEmail);
    formData.append("contactPhone", form.contactPhone);

    if (logoFile) {
      formData.append("logo", logoFile);
    }

    const response = await fetch("/api/universities/admin", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to add university.");
    }

    setMessage("University added successfully!");
    setForm(emptyForm);
    setLogoFile(null);
    setLogoPreview("");

    await loadUniversities();
  } catch (err) {
    setError(err instanceof Error ? err.message : "Something went wrong.");
  } finally {
    setSaving(false);
  }
}


function startEditing(university: University) {
  setEditingId(university.id);

  setEditForm({
    name: university.name,
    shortName: university.shortName,
    location: university.location,
    foundingYear: university.foundingYear?.toString() || "",
    type: university.type.toUpperCase(),
    description: university.description || "",
    website: university.website || "",
    tuitionFee: university.tuitionFee || "",
    majors: university.majors?.join("\n") || "",
    admissionRequirements: university.admissionRequirements?.join("\n") || "",
    contactEmail: university.contactEmail || "",
    contactPhone: university.contactPhone || "",
  });

  setMessage("");
  setError("");
}

  async function handleEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingId === null) return;

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `/api/universities/admin/${editingId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editForm),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update university.");
      }

      setMessage("University updated successfully!");
      setEditingId(null);
      setEditForm(emptyForm);
      await loadUniversities();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Manage Universities
        </h1>

        <p className="mb-8 text-gray-600">
          Add and manage universities in Cambodia.
        </p>

        {message && (
          <p className="mb-4 text-green-600">{message}</p>
        )}

        {error && (
          <p className="mb-4 text-red-600">{error}</p>
        )}

        {/* Add University */}
        <section className="mb-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Add New University
          </h2>

          <form onSubmit={handleAdd} className="space-y-4">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="University Name"
              className="w-full rounded-lg border p-3"
            />

            <input
              required
              value={form.shortName}
              onChange={(e) => setForm({ ...form, shortName: e.target.value })}
              placeholder="Short Name"
              className="w-full rounded-lg border p-3"
            />

            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Location"
              className="w-full rounded-lg border p-3"
            />

            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full rounded-lg border p-3"
            >
              <option value="PRIVATE">Private</option>
              <option value="PUBLIC">Public</option>
            </select>

            <textarea
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="University Description"
              rows={4}
              className="w-full rounded-lg border p-3"
            />

            <input
  type="number"
  value={form.foundingYear}
  onChange={(e) => setForm({ ...form, foundingYear: e.target.value })}
  placeholder="Founding Year (e.g. 2002)"
  className="w-full rounded-lg border p-3"
/>

<input
  value={form.website}
  onChange={(e) => setForm({ ...form, website: e.target.value })}
  placeholder="Official Website"
  className="w-full rounded-lg border p-3"
/>

<input
  value={form.tuitionFee}
  onChange={(e) => setForm({ ...form, tuitionFee: e.target.value })}
  placeholder="Tuition Fees"
  className="w-full rounded-lg border p-3"
/>

<textarea
  value={form.majors}
  onChange={(e) => setForm({ ...form, majors: e.target.value })}
  placeholder={"Available Majors (one per line)"}
  rows={4}
  className="w-full rounded-lg border p-3"
/>

<textarea
  value={form.admissionRequirements}
  onChange={(e) =>
    setForm({ ...form, admissionRequirements: e.target.value })
  }
  placeholder={"Admission Requirements (one per line)"}
  rows={4}
  className="w-full rounded-lg border p-3"
/>

<input
  type="email"
  value={form.contactEmail}
  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
  placeholder="Contact Email"
  className="w-full rounded-lg border p-3"
/>

<input
  value={form.contactPhone}
  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
  placeholder="Contact Phone"
  className="w-full rounded-lg border p-3"
/>


<div>
  <label className="mb-2 block font-semibold text-gray-700">
    University Logo
  </label>

  <input
    type="file"
    accept="image/png,image/jpeg,image/webp"
    onChange={(e) => {
      const file = e.target.files?.[0];

      if (file) {
        setLogoFile(file);
        setLogoPreview(URL.createObjectURL(file));
      }
    }}
    className="w-full rounded-lg border p-3"
  />

  {logoPreview && (
    <div className="mt-4">
      <p className="mb-2 text-sm text-gray-600">Logo Preview:</p>
      <Image
        src={logoPreview}
        alt="University logo preview"
        width={100}
        height={100}
        unoptimized
        className="h-24 w-24 rounded-lg border object-contain p-2"
      />
    </div>
  )}
</div>


            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Adding..." : "Add University"}
            </button>
          </form>
        </section>

        {/* Edit University */}
        {editingId !== null && (
          <section className="mb-10 rounded-xl border border-blue-200 bg-white p-6 shadow">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Edit University
            </h2>

            <form onSubmit={handleEdit} className="space-y-4">
              <input
                required
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
                placeholder="University Name"
                className="w-full rounded-lg border p-3"
              />

              <input
                required
                value={editForm.shortName}
                onChange={(e) =>
                  setEditForm({ ...editForm, shortName: e.target.value })
                }
                placeholder="Short Name"
                className="w-full rounded-lg border p-3"
              />

              <input
                required
                value={editForm.location}
                onChange={(e) =>
                  setEditForm({ ...editForm, location: e.target.value })
                }
                placeholder="Location"
                className="w-full rounded-lg border p-3"
              />

              <select
                value={editForm.type}
                onChange={(e) =>
                  setEditForm({ ...editForm, type: e.target.value })
                }
                className="w-full rounded-lg border p-3"
              >
                <option value="PRIVATE">Private</option>
                <option value="PUBLIC">Public</option>
              </select>

              <textarea
                required
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({ ...editForm, description: e.target.value })
                }
                placeholder="University Description"
                rows={4}
                className="w-full rounded-lg border p-3"
              />


<input
  type="number"
  value={editForm.foundingYear}
  onChange={(e) =>
    setEditForm({ ...editForm, foundingYear: e.target.value })
  }
  placeholder="Founding Year (e.g. 2002)"
  className="w-full rounded-lg border p-3"
/>

<input
  value={editForm.website}
  onChange={(e) =>
    setEditForm({ ...editForm, website: e.target.value })
  }
  placeholder="Official Website"
  className="w-full rounded-lg border p-3"
/>

<input
  value={editForm.tuitionFee}
  onChange={(e) =>
    setEditForm({ ...editForm, tuitionFee: e.target.value })
  }
  placeholder="Tuition Fees"
  className="w-full rounded-lg border p-3"
/>

<textarea
  value={editForm.majors}
  onChange={(e) =>
    setEditForm({ ...editForm, majors: e.target.value })
  }
  placeholder="Available Majors (one per line)"
  rows={4}
  className="w-full rounded-lg border p-3"
/>

<textarea
  value={editForm.admissionRequirements}
  onChange={(e) =>
    setEditForm({ ...editForm, admissionRequirements: e.target.value })
  }
  placeholder="Admission Requirements (one per line)"
  rows={4}
  className="w-full rounded-lg border p-3"
/>

<input
  type="email"
  value={editForm.contactEmail}
  onChange={(e) =>
    setEditForm({ ...editForm, contactEmail: e.target.value })
  }
  placeholder="Contact Email"
  className="w-full rounded-lg border p-3"
/>

<input
  value={editForm.contactPhone}
  onChange={(e) =>
    setEditForm({ ...editForm, contactPhone: e.target.value })
  }
  placeholder="Contact Phone"
  className="w-full rounded-lg border p-3"
/>


              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setEditForm(emptyForm);
                    setError("");
                  }}
                  className="rounded-lg bg-gray-200 px-6 py-3 font-semibold text-gray-800 hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* University List */}
        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            All Universities ({universities.length})
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-3">ID</th>
                  <th className="p-3">University</th>
                  <th className="p-3">Short Name</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {universities.map((university) => (
                  <tr key={university.id} className="border-b">
                    <td className="p-3">{university.id}</td>
                    <td className="p-3 font-medium">{university.name}</td>
                    <td className="p-3">{university.shortName}</td>
                    <td className="p-3">{university.location}</td>
                    <td className="p-3">{university.type}</td>
                    <td className="p-3">
                      
<div className="flex gap-2">
  <button
    onClick={() => startEditing(university)}
    className="rounded-lg bg-amber-500 px-4 py-2 text-white hover:bg-amber-600"
  >
    Edit
  </button>

  <button
    onClick={async () => {
      const confirmed = window.confirm(
        `Are you sure you want to delete ${university.name}?`
      );

      if (!confirmed) return;

      try {
        const response = await fetch(
          `/api/universities/admin/${university.id}`,
          { method: "DELETE" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to delete university.");
        }

        setMessage("University deleted successfully!");
        setError("");

        if (editingId === university.id) {
          setEditingId(null);
        }

        await loadUniversities();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      }
    }}
    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
  >
    Delete
  </button>
</div>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

