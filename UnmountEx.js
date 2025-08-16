
import React from "react";

class Sample1 extends React.Component
{
    constructor(props)
    {
        super(props);
        this.state = {show: true};

    }
    display = ()=>
    {
        this.setstate({show:false});

    }
    render()
    {
        let X;
        if(this.state.show)
        {
            X=<Sample2 />; 
        }
        return(
            <div>
                {X}
                <button type="button" onClick={this.display}>Delete</button>
            </div>
        );
    }

}
class Sample2 extends React.Component
{
    componentWillUnmount()
    {
        alert("This component is about to unMount");
    }
    render()
    {
        return(<h1>Welcome</h1>)
    }
}
export default Sample1;