# cadastroEstudante.py
from flask import Blueprint, request, jsonify
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash
import re

estudantes_bp = Blueprint("estudantes_bp", __name__)

def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="051526",
        database="UNIBUS"
    )

# =====================================================
# Cadastrar Estudante
# =====================================================
@estudantes_bp.route("/cadastro", methods=["POST"])
def cadastro():
    data = request.json or {}

    # Campos obrigatórios
    obrigatorios = [
        "nome_completo", "escola", "turma", "email",
        "numero_matricula", "nome_responsavel", "numero_responsavel", "senha"
    ]
    faltando = [c for c in obrigatorios if not data.get(c)]
    if faltando:
        print("[DEBUG] Campos faltando:", faltando)
        return jsonify({"erro": f"Campos obrigatórios faltando: {', '.join(faltando)}"}), 400

    # Validar matrícula (7 dígitos)
    if not re.fullmatch(r"\d{7}", str(data["numero_matricula"])):
        return jsonify({"erro": "Número de matrícula inválido. Deve conter 7 dígitos."}), 400

    # Validar telefone do responsável (10 a 11 dígitos)
    numeros_telefone = re.sub(r"\D", "", str(data["numero_responsavel"]))
    if len(numeros_telefone) < 10 or len(numeros_telefone) > 11:
        return jsonify({"erro": "Número do responsável inválido. Deve conter 10 ou 11 dígitos."}), 400

    conn = conectar()
    cursor = conn.cursor()
    try:
        senha_hash = generate_password_hash(data["senha"])

        # Criar profile
        print("[DEBUG] Inserindo profile...")
        cursor.execute("""
            INSERT INTO profiles (email, nome_completo, role)
            VALUES (%s, %s, 'estudante')
        """, (data["email"], data["nome_completo"]))
        profile_id = cursor.lastrowid
        print(f"[DEBUG] Profile inserido com sucesso! ID: {profile_id}")

        # Criar estudante vinculado ao profile
        print("[DEBUG] Inserindo estudante...")
        cursor.execute("""
            INSERT INTO estudantes (
                nome_completo, escola, turma, email,
                numero_matricula, nome_responsavel, numero_responsavel,
                senha, created_by, profile_id
            ) VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """, (
            data["nome_completo"],
            data["escola"],
            data["turma"],
            data["email"],
            data["numero_matricula"],
            data["nome_responsavel"],
            numeros_telefone,  # envia apenas números
            senha_hash,
            data.get("created_by"),  # opcional
            profile_id
        ))
        estudante_id = cursor.lastrowid
        print(f"[DEBUG] Estudante inserido com sucesso! ID: {estudante_id}")

        conn.commit()
        return jsonify({
            "mensagem": "Cadastro realizado com sucesso!",
            "estudante_id": estudante_id,
            "profile_id": profile_id
        }), 201

    except mysql.connector.IntegrityError as ie:
        print("[ERROR] IntegrityError:", ie)
        return jsonify({
            "erro": "Email ou número de matrícula já cadastrado.",
            "detalhe": str(ie)
        }), 409

    except mysql.connector.Error as erro:
        print("[ERROR] Erro no banco:", erro)
        return jsonify({
            "erro": "Erro no banco de dados.",
            "detalhe": str(erro)
        }), 500

    finally:
        cursor.close()
        conn.close()


# =====================================================
# Login Estudante
# =====================================================
@estudantes_bp.route("/login", methods=["POST"])
def login():
    data = request.json or {}
    email = data.get("email")
    senha = data.get("senha")
    if not email or not senha:
        return jsonify({"erro": "Email e senha são obrigatórios."}), 400

    conn = conectar()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("""
            SELECT id, nome_completo, email, numero_matricula, escola, turma, senha, profile_id
            FROM estudantes
            WHERE email = %s
        """, (email,))
        estudante = cursor.fetchone()

        if not estudante:
            return jsonify({"erro": "Email ou senha inválidos."}), 401

        senha_hash = estudante.get("senha")
        if not check_password_hash(senha_hash, senha):
            return jsonify({"erro": "Email ou senha inválidos."}), 401

        estudante.pop("senha", None)  # não retorna senha
        return jsonify(estudante), 200

    except mysql.connector.Error as erro:
        print("[ERROR] Erro no banco:", erro)
        return jsonify({
            "erro": "Erro no banco de dados.",
            "detalhe": str(erro)
        }), 500

    finally:
        cursor.close()
        conn.close()
