export function setDocumentMeta(title: string, description?: string): void {
  if (typeof document === "undefined") return;
  document.title = title;

  if (description) {
    let metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;
  }
}
