import { BrowserRouter, Route, Routes } from "react-router-dom"

import { DocumentListPage } from "@/pages/DocumentListPage"
import { DocumentPage } from "@/pages/DocumentPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DocumentListPage />} />
        <Route path="/documents/:id" element={<DocumentPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
