import React, { Component } from "react";
import DetailPost from "./Deitailpost";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type State = {
  posts: Post[];
};

export default class ListPost extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      posts: [
        {
          id: 1,
          title: "Tại sao nên học ReactJS",
          content: "Học ReactJS để làm gì",
          author: "David",
        },
        {
          id: 2,
          title: "Props trong ReactJS",
          content:
            "Props giúp truyền dư liệu tư component con xuống component cha",
          author: "Linda",
        },
        {
          id: 3,
          title: "State trong ReactJS là gì?",
          content: "State giúp trữ trạng thái dữ liệu bên trong một component",
          author: "David",
        },
      ],
    };
  }
  render() {
    return (
      <>
        <h2>Danh sách bìa viết</h2>
        {this.state.posts.map((post) => (
          <DetailPost key={post.id} {...post} />
        ))}
      </>
    );
  }
}