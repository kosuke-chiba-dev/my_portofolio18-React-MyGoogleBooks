import React from "react";
import { Link } from "react-router-dom";
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const hoverStyled = css`
  transition: opacity ease 0.3s;
  &:hover {
    opacity: 0.6;
  }
`;

const buttonStyled = css`
  padding: 8px 12px;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  display: inline-block;
  ${hoverStyled}
`;

const NotFound = () => {
  return (
    <div
      className="inner"
      css={css`
        padding: 0 14px;
      `}
    >
      <h2
        css={css`
          font-size: 22px;
          font-weight: bold;
          margin: 24px 0 18px;
        `}
      >
        NotFound
      </h2>

      <div css={css`display: flex; gap: 15px;`}>

      <Link
        to="/"
        css={[
          buttonStyled,
          css`
          background-color: red;
          `,
        ]}
        >
        お気に入り本一覧へ
      </Link>
        <Link
        to="/search"
        css={[
          buttonStyled,
          css`
          background-color: blue;
          `,
        ]}
        >
        検索ページへ
      </Link>
        </div>
    </div>
  );
};

export default NotFound;
