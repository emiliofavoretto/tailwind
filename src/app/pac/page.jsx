'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { User } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card, Pagination, Spin } from 'antd';

export default function Page() {
    const [personagens, setPersonagens] = useState([]);
    const [totalDeItens, setTotalDeItens] = useState(0);
    const [pagina, setPagina] = useState(1);
    const [carregando, setCarregando] = useState(false);

    const buscarPersonagens = async (numeroDePagina) => {
        setCarregando(true);
        toast.loading('Carregando personagens...', { id: 'personagens' });

        try {
            const { data } = await axios.get(
                `https://rickandmortyapi.com/api/characters`,
            );
            setPersonagens(data.results);
            setTotalDeItens(data.info.count);
            setPagina(numeroDePagina);
            toast.success('Personagens carregados!', { id: 'personagens' });
        } catch (error) {
            toast.error('Erro ao carregar personagens', { id: 'personagens' });
            console.error(`Erro de busca e carregamento da API: ${error}`);
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        buscarPersonagens(pagina);
    }, [pagina]);

    return (
        <div className="flex min-h-screen flex-col p-6">
            <header className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:pr-10">
                <h1 className="flex items-center gap-2 text-2xl font-bold sm:text-4xl">
                    <User />
                    Personagens
                </h1>
                <Pagination
                    simple
                    current={pagina}
                    pageSize={20}
                    total={totalDeItens}
                    onChange={(page) => setPagina(page)}
                />
            </header>
            <div>
                {carregando ? (
                    <div className="flex flex-1 items-center justify-center gap-2 py-12">
                        <Spin size="large" />
                        <p>Carregando...</p>
                    </div>
                ) : (
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        {personagens.map((personagem) => (
                            <Card
                                key={personagem.id}
                                className='w-full max-w-70 shadow-lg transition-transform
                                hover:scale=105'
                                hoverable
                                style={{ width: 200 }}
                                cover={
                                    <Image
                                        src={personagem.image}
                                        alt={personagem.name}
                                        width={280}
                                        height={280}
                                        className="h-auto w-full"
                                    />
                                }>
                                <Card.Meta
                                    title={personagem.name}
                                    description={`${personagem.status} - ${personagem.species}`}
                                />
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
