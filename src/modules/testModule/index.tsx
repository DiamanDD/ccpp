import React from "react";

interface Props {
    id: number;
}

export const TestModule = ({id}: Props) => {
    return <h2>{id}</h2>
}