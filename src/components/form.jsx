import { useState } from 'react';
import { db, storage } from '../firebase/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

function FormularioDocumentos({ userId }) {
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    etiquetas: [],
    visibilidad: 'publica',
    archivo: null,
    tipoArchivo: ''
  });

  const handleTagToggle = (tag) => (e) => {
    const checked = e.target.checked;
    setFormData((prev) => ({
      ...prev,
      etiquetas: checked
        ? [...prev.etiquetas, tag]
        : prev.etiquetas.filter((t) => t !== tag)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const archivoRef = ref(storage, `documentos/${formData.archivo.name}`);
      await uploadBytes(archivoRef, formData.archivo);
      const urlArchivo = await getDownloadURL(archivoRef);

      await addDoc(collection(db, 'documentos'), {
        titulo: formData.titulo,
        descripcion: formData.descripcion,
        etiquetas: formData.etiquetas,
        icono: '&#128196;',
        urlArchivo,
        tipoArchivo: formData.archivo.type,
        fechaSubida: serverTimestamp(),
        estadoArchivo: 'activo',
        Idautor: userId,
        visibilidad: formData.visibilidad
      });

      alert('&#128193; Documento subido correctamente');
      setFormData({
        titulo: '',
        descripcion: '',
        etiquetas: [],
        visibilidad: 'publica',
        archivo: null,
        tipoArchivo: ''
      });
    } catch (error) {
      console.error('Error al subir:', error);
    }
  };

  return (
<form onSubmit={handleSubmit} className="container mt-4 p-4 bg-dark text-white rounded shadow">
  <h2 className="mb-4">&#128229; Subida de documentos</h2>

  <div className="mb-3">
    <label className="form-label text-light">Archivo</label>
    <input
      type="file"
      accept=".pdf,.docx,.png,.jpg,.zip"
      onChange={(e) => setFormData({ ...formData, archivo: e.target.files[0] })}
      className="form-control bg-secondary text-white border-0"
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label text-light">Título</label>
    <input
      type="text"
      placeholder="Título"
      value={formData.titulo}
      onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
      className="form-control bg-secondary text-white border-0"
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label text-light">Descripción</label>
    <textarea
      placeholder="Descripción"
      value={formData.descripcion}
      onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
      className="form-control bg-secondary text-white border-0"
    />
  </div>

  <div className="mb-3">
    <label className="form-label text-light">Privacidad</label>
    <select
      value={formData.visibilidad}
      onChange={(e) => setFormData({ ...formData, visibilidad: e.target.value })}
      className="form-select bg-secondary text-white border-0"
    >
      <option value="publica">Publica</option>
      <option value="privada">Privada</option>
    </select>
  </div>

  <fieldset className="mb-3">
    <legend className="form-label text-light">Etiquetas</legend>
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagHardware"
        value="hardware"
        onChange={handleTagToggle('hardware')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagHardware">Hardware</label>
    </div>
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagSoftware"
        value="software"
        onChange={handleTagToggle('software')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagSoftware">Software</label>
    </div>
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagWindows"
        value="Windows"
        onChange={handleTagToggle('windows')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagWindows">Windows</label>
    </div>
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagLinux"
        value="linux"
        onChange={handleTagToggle('linux')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagLinux">Linux</label>
    </div>
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagRedes"
        value="redes"
        onChange={handleTagToggle('redes')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagRedes">Redes</label>
    </div>   
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagPracticas"
        value="practicas"
        onChange={handleTagToggle('practicas')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagPracticas">Practicas</label>
    </div>            
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagApuntes"
        value="apuntes"
        onChange={handleTagToggle('apuntes')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagApuntes">Apuntes</label>
    </div>            
    <div className="form-check form-check-inline">
      <input
        type="checkbox"
        id="tagTutorial"
        value="tutorial"
        onChange={handleTagToggle('tutorial')}
        className="form-check-input"
      />
      <label className="form-check-label text-white" htmlFor="tagTutorial">Tutorial</label>
    </div>            

  </fieldset>

  <button type="submit" className="btn btn-outline-light">Subir documento</button>
</form>
 );
}

export default FormularioDocumentos;
