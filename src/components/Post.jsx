const Post = ({ postDetail }) => {
  const { id, title, cover, author, createdAt, summary } = postDetail;

  return (
    <a href={"/post/" + id}>
      <div className="card card-side bg-base-100 shadow-sm" key={id}>
        <figure className="md:1/2 flex items-center justify-center">
          <img src={cover} alt={title} />
        </figure>

        <div className="card-body">
          <h2 className="card-title">{title}</h2>

          <p>
            {author} | {createdAt}{" "}
          </p>

          <p>{summary}</p>
        </div>
      </div>
    </a>
  );
};

export default Post;
