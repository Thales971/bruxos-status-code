
import dados from "./../models/dados.js";
const {bruxos} = dados;

const getAllBruxos = (req, res) => {

res.status(200).json({
status:200,
success: true,
message: "Lista de bruxos apareceu com sucesso",
total: bruxos.length,
bruxos: bruxos,
});
};

const getBruxoById = (req, res) => {
let id = parseInt(req.params.id);

const bruxo = bruxos.find(b => b.id === id);

if(bruxo) {
    res.status(200).json({
        stattus: 200,
        sucess: "true",
        message: "Bruxo encontrado com sucesso",
        bruxo: bruxo
    });
} else {
    res.status(404).json({
        status: 404,
        sucess: "false",
        message: "Bruxo não encontrado",
        error: "Bruxo_not_found",
        suggestion: ["Verifique se o ID está correto"]
    });
}
};


const createBruxo = (req, res) => {
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    if(!nome || !casa) {
        return res.status(400).json({
            status: 400,
            sucess: "false",
            message: "Nome e casa são obrigatórios",
            error: "OBRIGATORY_ELEMENTS",
            suggestion: ["Verifique os campos nome e casa no corpo da requisição"]
        });
    }


    const nomeExiste = bruxos.some(
        (b) => b.nome.toLowerCase() === nome.toLowerCase()
      );

if (nomeExiste) {
        return res.status(409).json({
            status: 409,
            success: "false",
            message: `Bruxo com nome ${nome} já existe!`,
            error: "BRUXO_ALREADY_EXISTS",
            suggestion: ["Utilize outro nome para cadastrar o bruxo."]
        });
    }

    const novoBruxo = {
        id: bruxos.length + 1,
        nome: nome,
        casa: casa,
        anoNascimento: anoNascimento,
        especialidade: especialidade,
        nivelMagia: nivelMagia,
        ativo: ativo
    };

    bruxos.push(novoBruxo);

res.status(201).json({
status: 201,
sucess: "true",
message: "Bruxo criado com sucesso",
bruxo: novoBruxo
});

};

const deleteBruxo = (req, res) => {
let id = parseInt(req.params.id);

if (isNaN(id)) {
    return res.status(400).json({
        sucess: "false",
        message: "ID deve ser um número válido"
    });
}

const { Diretor } = req.query;

if (Diretor === "false") {
return res.status(403).json({
    status : 403,
    sucess: "false",
    message: "Apenas diretores podem remover bruxos",
    error: "AUTHENTICACAO_NEGADA",
suggestion: ["Mudar a autenticação"]
});
}

const idParaApagar = parseInt(id);



const bruxoParaRemover = bruxos.find((b) => b.id === idParaApagar);
if(!bruxoParaRemover) {
    return res.status(404).json({
        sucess: "false",
        message: `Bruxo com id ${id} não encontrado para remover`
    })
}

    const bruxosFiltrados = bruxos.filter((bruxo) => bruxo.id !== idParaApagar);
   
    bruxos.splice(0, bruxos.length, ...bruxosFiltrados);

    res.status(200).json({
        status: 200,
        sucess: "true",
        message: "Bruxo removido com sucesso",
        bruxoRemovido: bruxoParaRemover
    });
};

const updateBruxo = (req, res) => {
    const  id  =  parseInt(req.params.id);
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    // Validar ID
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "ID deve ser um número válido!",
    });
  }


   // Verificar se toy existe
   const bruxoExiste = bruxos.find((b) => b.id === id);

   if (!bruxoExiste) {
     return res.status(404).json({
       status: 404,
       success: false,
       message: `Bruxo com ID ${id} não encontrado para atualização!`,
       error: "ID_NOT_FOUND",
       suggestions: ["Check the id"]
     });
   }

   // Atualizar toy usando map
   const bruxosAtualizados = bruxos.map((bruxo) =>
    bruxo.id === id
      ? {
          ...bruxo,
          ...(nome && { nome }),
          ...(casa && { casa }),
          ...(anoNascimento && { anoNascimento: parseInt(anoNascimento) }),
          ...(especialidade && { especialidade }),
          ...(nivelMagia && { nivelMagia }),
          ...(ativo !== undefined && { ativo }),
        }
      : bruxo
  );

  bruxos.splice(0, bruxos.length, ...bruxosAtualizados);

  // Buscar bruxo atualizado para retorno
  const bruxoAtualizado = bruxos.find((b) => b.id === id);

  res.status(200).json({
    status:200,
    success: true,
    message: `Dados dos bruxos ID ${id} atualizados com sucesso!`,
    bruxo: bruxoAtualizado,
  });
};


export { getAllBruxos, getBruxoById, createBruxo, deleteBruxo, updateBruxo };