import { User } from "../models/user.model.js";


const options = {
    httpOnly: true,
    secure: true
}

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if ([email, password].some((field) => field.trim() === "")) {
            return res.status(404).json({
                message: "All fields are mandatory to fill",
                success: false
            })
        }

        /////////////////////////  existed user code ///////////////////////////////////////

        let user = await User.findOne({ email });
        // if(user){

            if (!user) {
                return res.status(404).json({
                message: "User is not admin, please login with admin email"
            })
        }

        const isPasswordValid = await user.isPasswordValid(password);
        if (!isPasswordValid) {
            return res.status(404).json({
                message: "Password incorrect",
                success: false
            })
        }
        
        let access = await user.generateAccessToken();
        return res
        .status(200)
        .cookie("accessToken", access, options)
        .json({
            user,
            access,
            message: "LoggedIn Successfully",
            success: true
        })
    // }-
        ///////////////////////////////////////// existed user code ends here /////////////////////////////


        ////////////////////////////////////////// new user code //////////////////////////////////
        //  user = await User.create({
        //     email,
        //     password
        // })

        // if (!user) {
        //     return res.status(404).json({
        //         message: "Unable to login, please try again later",
        //         success: false
        //     })
        // };
        // user = await User.findById(user._id).select("-password");
        // if (!user) {
        //     return res.status(404).json({
        //         message: "user not found, please try again later",
        //         success: false
        //     })
        // };
        // let access = await user.generateAccessToken();

        // return res
        //     .status(201)
        //     .cookie("accessToken", access, options)
        //     .json({
        //         user,
        //         access,
        //         message: "Loggedin Successfully",
        //         success: true
        //     })

        ////////////////////////////// create new user code ends here ///////////////////////////////////////////////
    } catch (error) {
        console.log("Something went wrong at user.controller.js at login :", error);

        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })

    }
}

export const userLogout = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(404).json({
                message: "User not loggedin, please login",
                success: false
            })
        }

        return res
            .status(200)
            .clearCookie("accessToken", options)
            .json({
                message: "User loggedout successfully",
                success: true
            })

    } catch (error) {
        console.log("Something went wrong at user.controller.js at logout :", error);

        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })

    }
}