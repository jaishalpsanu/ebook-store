
import { memo } from "react"

function Footer() {
  return (
    <footer className="bg-green-900 text-white py-8 text-center">

      <h2 className="text-xl font-bold mb-3">
        EBook-Store
      </h2>

      <p className="text-sm text-green-100 mb-2">
        Email: ebookstore@gmail.com
      </p>

      <p className="text-sm text-green-100">
        © 2026 Ebook Store. All Rights Reserved.
      </p>

    </footer>
  );
}

export default memo(Footer)
