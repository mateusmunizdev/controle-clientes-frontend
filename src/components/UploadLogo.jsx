import { useState } from "react";
import { useClients } from "../hooks/useClients";
import { LogoContext } from "../contexts/LogoContext";

const UploadLogo = ({ fecharInput }) => {
  const { postLogo, getLogo } = useClients();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert("Selecione uma imagem antes de enviar!");
      return;
    }

    postLogo(file);
    getLogo();
    fecharInput();
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Escolha um arquivo de imagem válido!");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile)); // pra mostrar preview
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Selecione sua logo</label>

      <input
        name="logo"
        onChange={handleFileChange}
        type="file"
        accept="image/*"
      />

      {preview && (
        <img src={preview} alt="Preview" style={{ maxWidth: "200px" }} />
      )}

      <input type="submit" value="Enviar" />
    </form>
  );
};

export default UploadLogo;
