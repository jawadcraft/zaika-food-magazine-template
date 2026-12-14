import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { deleteNote, getNote, saveNote } from '../../lib/idb';

/**
 * A small personal cooking journal. Notes and photos are stored in IndexedDB
 * on this device only, never uploaded anywhere.
 */
export function KitchenNote({ recipeSlug }: { recipeSlug: string }) {
  const [text, setText] = useState('');
  const [noteId, setNoteId] = useState<string | null>(null);
  const [photo, setPhoto] = useState<Blob | undefined>(undefined);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    getNote(recipeSlug)
      .then((note) => {
        if (!active || !note) return;
        setText(note.text);
        setNoteId(note.id);
        if (note.photo) {
          setPhoto(note.photo);
          setPreview(URL.createObjectURL(note.photo));
        }
      })
      .catch(() => setStatus('Local notes are unavailable in this browser.'));
    return () => {
      active = false;
    };
  }, [recipeSlug]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const onPhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (preview) URL.revokeObjectURL(preview);
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const onSave = async () => {
    try {
      const id = noteId ?? `note-${recipeSlug}`;
      await saveNote({ id, recipeSlug, text, photo, updatedAt: Date.now() });
      setNoteId(id);
      setStatus('Saved on this device.');
    } catch {
      setStatus('Could not save. This browser may block local storage.');
    }
  };

  const onDelete = async () => {
    if (!noteId) return;
    try {
      await deleteNote(noteId);
      setText('');
      setPhoto(undefined);
      if (preview) URL.revokeObjectURL(preview);
      setPreview(null);
      setNoteId(null);
      if (fileRef.current) fileRef.current.value = '';
      setStatus('Note deleted.');
    } catch {
      setStatus('Could not delete the note.');
    }
  };

  return (
    <section className="kitchen-note" aria-labelledby="kitchen-note-title">
      <div className="kitchen-note__head">
        <div>
          <p className="eyebrow">Your kitchen</p>
          <h2 id="kitchen-note-title" className="section-title">
            A note for next time
          </h2>
        </div>
        <Camera size={20} aria-hidden="true" />
      </div>
      <p className="kitchen-note__intro">
        What worked, what you changed, how long it actually took. Kept in this browser with IndexedDB, never sent
        anywhere.
      </p>
      <label className="visually-hidden" htmlFor={`note-${recipeSlug}`}>
        Your note
      </label>
      <textarea
        id={`note-${recipeSlug}`}
        rows={4}
        placeholder="I used half the chili and added a squeeze of lemon at the end…"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="kitchen-note__media">
        <label className="button button--ghost kitchen-note__upload">
          <Camera size={15} aria-hidden="true" />
          {photo ? 'Change photo' : 'Add a photo'}
          <input ref={fileRef} type="file" accept="image/*" onChange={onPhoto} className="visually-hidden" />
        </label>
        {preview && (
          <figure className="kitchen-note__preview">
            <img src={preview} alt="Your uploaded dish" />
            <button
              type="button"
              className="icon-button"
              onClick={() => {
                setPhoto(undefined);
                setPreview(null);
                if (fileRef.current) fileRef.current.value = '';
              }}
              aria-label="Remove photo"
            >
              <Trash2 size={14} />
            </button>
          </figure>
        )}
      </div>
      <div className="kitchen-note__actions">
        <button type="button" className="button button--solid" onClick={onSave}>
          Save note
        </button>
        {noteId && (
          <button type="button" className="text-button" onClick={onDelete}>
            Delete
          </button>
        )}
        <p role="status" className="kitchen-note__status">
          {status}
        </p>
      </div>
    </section>
  );
}
