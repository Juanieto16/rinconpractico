import { useLocation } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import PdfViewer from '../components/pdfviewer';

function PdfViewerPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const fileUrl = params.get('url');
  //const fileUrl = "url";

  return (
    <div style={{ padding: '20px' }}>
      <h3>Documento PDF</h3>
      {fileUrl ? (
        <PdfViewer fileUrl={fileUrl} />
      ) : (
        <p>No se proporcionó una URL válida para el PDF.</p>
      )}
    </div>
  );
}

export default PdfViewerPage;