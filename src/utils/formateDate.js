export const formatarDataBR = (date) => {
      const dia = String(date.getDate()).padStart(2, "0"); // garante dois dígitos
      const mes = String(date.getMonth() + 1).padStart(2, "0"); // meses começam do 0
      const ano = date.getFullYear();
      return `${dia}/${mes}/${ano}`;
    };