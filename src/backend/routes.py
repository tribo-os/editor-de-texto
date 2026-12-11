from fastapi import APIRouter

from servidor.github_info import consultar_versao

router = APIRouter()

@router.get("/github/versao")
def consultar_github():
    return consultar_versao()
