import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NoteList from './pages/NoteList'
import NoteDetail from './pages/NoteDetail'
import NoteNew from './pages/NoteNew'
import NoteEdit from './pages/NoteEdit'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<NoteList />} />
        <Route path="/notes/new" element={<NoteNew />} />
        <Route path="/notes/:id" element={<NoteDetail />} />
        <Route path="/notes/:id/edit" element={<NoteEdit />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
