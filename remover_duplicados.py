#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os

# Lista de arquivos com suas linhas finais (manter até estas linhas)
arquivos = [
    {
        "caminho": r"c:\Users\Cliente\Pictures\crud-react-plataforma-de-cursos\frontend\src\pages\CertificadosPages\CertificadoTable.tsx",
        "manter_ate_linha": 107
    },
    {
        "caminho": r"c:\Users\Cliente\Pictures\crud-react-plataforma-de-cursos\frontend\src\pages\ProgressoPages\ProgressoTable.tsx",
        "manter_ate_linha": 106
    },
    {
        "caminho": r"c:\Users\Cliente\Pictures\crud-react-plataforma-de-cursos\frontend\src\pages\PagamentosPages\PagamentoTable.tsx",
        "manter_ate_linha": 108
    },
    {
        "caminho": r"c:\Users\Cliente\Pictures\crud-react-plataforma-de-cursos\frontend\src\pages\TrilhaCursosPages\TrilhaCursoTable.tsx",
        "manter_ate_linha": 105
    },
    {
        "caminho": r"c:\Users\Cliente\Pictures\crud-react-plataforma-de-cursos\frontend\src\pages\AvaliacoesPages\AvaliacaoTable.tsx",
        "manter_ate_linha": 107
    }
]

def remover_linhas_duplicadas(caminho_arquivo, manter_ate):
    """Remove linhas duplicadas após a linha especificada"""
    try:
        # Ler o arquivo
        with open(caminho_arquivo, 'r', encoding='utf-8') as f:
            linhas = f.readlines()
        
        # Manter apenas até a linha especificada (índice manter_ate - 1)
        linhas_limpas = linhas[:manter_ate]
        
        # Escrever o arquivo limpo
        with open(caminho_arquivo, 'w', encoding='utf-8') as f:
            f.writelines(linhas_limpas)
        
        linhas_removidas = len(linhas) - len(linhas_limpas)
        print(f"✓ {caminho_arquivo}")
        print(f"  Total de linhas: {len(linhas)} → {len(linhas_limpas)} (removidas {linhas_removidas} linhas)")
        return True
    except Exception as e:
        print(f"✗ Erro ao processar {caminho_arquivo}: {e}")
        return False

def main():
    print("Removendo código duplicado dos arquivos TypeScript/React...\n")
    
    sucesso = 0
    erro = 0
    
    for arquivo in arquivos:
        if remover_linhas_duplicadas(arquivo["caminho"], arquivo["manter_ate_linha"]):
            sucesso += 1
        else:
            erro += 1
        print()
    
    print(f"\nResumo: {sucesso} arquivo(s) processado(s) com sucesso, {erro} erro(s)")

if __name__ == "__main__":
    main()
