// import { useParams } from 'next/navigation';
import { getPost, getAllPostSlugs } from '~/lib/post';

interface BlogPostProps {
    post: Post;
}

export const getStaticPaths: GetStaticPaths<PathProps> = async () => {
    const posts = await getAllPostSlugs();

    return {
        paths: posts.map((post) => ({
            params: {
                test: post.replace(/\.md/, ''),
            },
        })),
        fallback: false,
    };
};


export const getStaticProps: GetStaticProps<BlogPostProps, PathProps> = async ({ params }) => {
    const { frontmatter, source } = await getPost(params.slug);

    return {
        props: {
            post: {
                frontmatter,
                source,
            },
        },
    };
};

export default function TestPage() {
    // const params = useParams(); // { id: '123' }

    return (
        <div>
            <h1>Product ID:</h1>
        </div>
    );
}