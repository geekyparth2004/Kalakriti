"use client";
import { useState, type FormEvent } from "react";
import { api } from "./Account";
import type { Collection, LiveProduct } from "@/lib/live-catalog";
export function ProductEditor({
  product,
  collections,
  onClose,
  onSaved,
}: {
  product?: LiveProduct;
  collections: Collection[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [images, setImages] = useState<string[]>(product?.images ?? []),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    if (images.length + files.length > 10) {
      setError("Choose up to ten photos.");
      return;
    }
    setBusy(true);
    try {
      for (const file of Array.from(files)) {
        if (file.size > 5 * 1024 * 1024)
          throw Error("Each image must be 5 MB or smaller.");
        const r = await fetch("/api/manage/photo", {
            method: "POST",
            body: file,
          }),
          data = (await r.json()) as { error?: string; path: string };
        if (!r.ok) throw Error(data.error);
        setImages((current) => [...current, data.path]);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await api("product", {
        ...Object.fromEntries(form),
        id: product?.id,
        version: product?.version,
        price: Number(form.get("price")),
        stock: form.get("stock") === "" ? null : Number(form.get("stock")),
        tags: form.getAll("tags"),
        images,
      });
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="ops-panel">
      <div className="section-head">
        <h2>{product ? "Edit item" : "Add item"}</h2>
        <button disabled={busy} onClick={onClose}>
          Close
        </button>
      </div>
      <form onSubmit={save}>
        <fieldset>
          <legend>Product photos</legend>
          <div className="editor-photos">
            {images.map((url, i) => (
              <figure key={url}>
                <img src={url} alt={"Product photo " + (i + 1)} />
                <figcaption>
                  {i === 0 ? (
                    "Cover photo"
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setImages([url, ...images.filter((p) => p !== url)])
                      }
                    >
                      Make cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setImages(images.filter((p) => p !== url))}
                  >
                    Remove
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
          <label>
            Add photos
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              disabled={busy}
              onChange={(e) => {
                void upload(e.target.files);
                e.target.value = "";
              }}
            />
            <small>JPEG, PNG or WebP. Up to 10 photos, 5 MB each.</small>
          </label>
        </fieldset>
        <div className="form-grid">
          <label>
            Product name
            <input
              name="name"
              defaultValue={product?.name}
              required
              maxLength={120}
            />
          </label>
          <label>
            Heading
            <input
              name="heading"
              defaultValue={product?.heading}
              maxLength={180}
            />
          </label>
          <label>
            Price (₹)
            <input
              type="number"
              name="price"
              min="1"
              max="10000000"
              required
              defaultValue={product?.price}
            />
          </label>
          <label>
            Units on hand
            <input
              type="number"
              name="stock"
              min="0"
              max="10000000"
              defaultValue={product?.stock ?? ""}
              placeholder="Not counted"
            />
          </label>
          <label>
            Material
            <input
              name="material"
              maxLength={100}
              defaultValue={product?.material}
            />
          </label>
        </div>
        <label>
          Description
          <textarea
            name="description"
            rows={4}
            maxLength={3000}
            required
            defaultValue={product?.description}
          />
        </label>
        <fieldset>
          <legend>Collections</legend>
          <div className="tag-options">
            {collections.map((c) => (
              <label key={c.slug}>
                <input
                  type="checkbox"
                  name="tags"
                  value={c.slug}
                  defaultChecked={product?.tags.includes(c.slug)}
                />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <button className="solid" disabled={busy}>
          {busy ? "Working…" : "Save item"}
        </button>
      </form>
    </section>
  );
}
