import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateValue } from "../redux/slices/CounterSlice";
import Page from "../components/global/Page";

function DashboardHome() {
    const dispatch = useDispatch();
    const { value: count } = useSelector((state) => state.counter);
    const {user} = useSelector((state)=> state.auth);

    return (
        <Page title="Dashboard Home">
            <div className="mt-10">
                <button
                    onClick={() => dispatch(updateValue(count + 1))}
                    className="px-4 py-4 bg-blue-500 text-white rounded"
                >
                    count is {count}
                </button>
                <h1>
                    Hello {user?.name}
                </h1>
            </div>
        </Page>
    );
}

export default DashboardHome;
