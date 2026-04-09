import styled from "styled-components";

export const ItemContainer = styled.div`
    width: 80%;
    
    h3 {
        font-size: 32px;
        color: #FAFAFA;
    }

    p {
        font-size: 16px;
        color: #FAFAFA60;
        margin-bottom: 20px;
    }

    button.remove {
        background: transparent;
        border: 0;
        color: #FF0000;
        margin-top: 20px;
        cursor: pointer;

        &:hover {
            color: #FF000080;
        }
    }

    hr {
        color: #FAFAFA60;
        margin: 20px 0;
    }
`