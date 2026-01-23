#--------------------- Class to generate the input template ---------------------------
import wx
import numpy as np
import os
import sys

# Setup paths for relative imports
G_OPT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(G_OPT_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

import backend.G_Optimization.G_Optimization_class as gopt

class Make_First_Template(wx.Frame):

            def __init__(self):
                        wx.Frame.__init__(self, None, title="First_Template")
                        self.Center()
                        self.First_Template_Panel = wx.Panel(self)
                        self.First_Template_Panel.SetBackgroundColour("pink")


                        ins = gopt.Do_G_Optimization()

                        #print ins.accel_voltage