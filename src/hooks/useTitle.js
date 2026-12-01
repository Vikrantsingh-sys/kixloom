import { useEffect } from 'react'
export default function useTitle(title, desc) {
  useEffect(() => {
    document.title = title ? `${title} | KIXLOOM` : "KIXLOOM – Step Into Style | Premium Men's Footwear"
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc)
  }, [title, desc])
}
