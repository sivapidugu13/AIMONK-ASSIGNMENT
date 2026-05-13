from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

SQLALCHEMY_DATABASE_URL = "sqlite:///./database.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class TreeModel(Base):
    __tablename__ = "trees"
    id = Column(Integer, primary_key=True, index=True)
    structure = Column(JSON)

Base.metadata.create_all(bind=engine)
app = FastAPI()

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/trees")
def get_trees():
    db = SessionLocal()
    trees = db.query(TreeModel).all()
    db.close()
    return trees

@app.post("/trees")
def save_tree(data: dict):
    db = SessionLocal()
    new_tree = TreeModel(structure=data)
    db.add(new_tree)
    db.commit()
    db.refresh(new_tree)
    db.close()
    return new_tree

@app.put("/trees/{tree_id}")
def update_tree(tree_id: int, data: dict):
    db = SessionLocal()
    tree = db.query(TreeModel).filter(TreeModel.id == tree_id).first()
    if not tree: raise HTTPException(status_code=404)
    tree.structure = data
    db.commit()
    db.close()
    return {"status": "success"}