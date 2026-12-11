import hashlib
import json
import sys
from pathlib import Path

from fastapi import APIRouter, HTTPException

module_dir = Path(__file__).parent
for filename, expected in json.loads((module_dir / 'wheels.lock.json').read_text()).items():
    wheel = module_dir / 'wheels' / filename
    if hashlib.sha256(wheel.read_bytes()).hexdigest() != expected:
        raise RuntimeError(f'Dependência do editor corrompida: {filename}')
    sys.path.insert(0, str(wheel))

from github import Github, GithubException
from importlib.metadata import version
from requests.exceptions import RequestException

router = APIRouter()

@router.get('/github/versao')
def consultar_versao():
    try:
        with Github(timeout=4, retry=0) as client:
            repo = client.get_repo('tribo-os/editor-de-texto', lazy=True)
            head = repo.get_branch('main').commit.sha
            manifest = repo.get_contents('tribo.json', ref=head)
            return {'repository': repo.full_name, 'version': json.loads(manifest.decoded_content)['versao'],
                    'commit': head, 'client': version('PyGithub')}
    except (GithubException, RequestException) as exc:
        raise HTTPException(502, 'O GitHub não respondeu à consulta.') from exc
