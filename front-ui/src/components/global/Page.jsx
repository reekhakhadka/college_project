import { forwardRef, useEffect } from "react";

const Page = forwardRef(({ children, title = "", ...other }, ref) => {
    useEffect(() => {
        if (title) {
            document.title = `${title} | TU CDC`;
        }
    }, [title]);

    return (
        <div ref={ref} {...other}>
            {children}
        </div>
    );
});

export default Page;
