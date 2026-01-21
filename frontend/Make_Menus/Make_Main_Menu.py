#---------------------------- THis code will be called b# y the main code to make the menu ------------------
#--- This module file will have many class, which makes the pop up menus  -------------------------------


import numpy as np
import wx
import os
import sys
import wx.lib.agw.gradientbutton as GB

# Setup paths for relative imports
MAKE_MENUS_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.dirname(MAKE_MENUS_DIR)
PROJECT_ROOT = os.path.dirname(FRONTEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

import EMCD_GUI_beta as Main_Frame
from frontend.ui_theme import Theme, Fonts, style_button, style_panel

#---------------------------- Class to make the main menu, which shows the collection of the main calculation that can be performed with this code --------
# ***************************************************************************************************************************************************
class Make_Option_Menu():
            def __init__(self):
                        pass

            def Show_Menu_Opition(self):
            #-------- Main Menu_Frame is not inhertiated by the class, rather then it is inside the function and  and seperate panel
                        self.Menu_Frame = wx.Frame(None, title="Calculations", style=wx.DEFAULT_FRAME_STYLE & ~wx.MAXIMIZE_BOX)
                        self.Menu_Dimension_X = 360
                        self.Menu_Dimension_Y = 280
                        self.Main_window_x, self.Main_window_y = wx.GetDisplaySize()

                        self.Menu_Frame.SetSize((int(self.Menu_Dimension_X), int(self.Menu_Dimension_Y)))
                        self.Menu_Frame.Center()
                        
                        # Main panel container
                        main_panel = wx.Panel(self.Menu_Frame)
                        main_panel.SetBackgroundColour(wx.Colour(250, 250, 252))
                        main_sizer = wx.BoxSizer(wx.VERTICAL)
                        
                        # Elegant header
                        header_panel = wx.Panel(main_panel, size=(-1, 60))
                        header_panel.SetBackgroundColour(wx.Colour(45, 55, 72))
                        header_sizer = wx.BoxSizer(wx.VERTICAL)
                        
                        header_text = wx.StaticText(header_panel, -1, "EMCD Calculations")
                        header_text.SetFont(wx.Font(14, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD))
                        header_text.SetForegroundColour(wx.WHITE)
                        header_sizer.Add(header_text, flag=wx.ALL | wx.ALIGN_CENTER, border=18)
                        header_panel.SetSizer(header_sizer)
                        
                        main_sizer.Add(header_panel, flag=wx.EXPAND)
                        
                        # Content panel
                        content_panel = wx.Panel(main_panel)
                        content_panel.SetBackgroundColour(wx.Colour(250, 250, 252))
                        content_sizer = wx.BoxSizer(wx.VERTICAL)
                        
                        content_sizer.AddSpacer(20)

                        # G Optimization Button - Professional style
                        self.G_Optimization_Button = wx.Button(content_panel, -1, "Optimize G (hkl)", size=(-1, 48))
                        self.G_Optimization_Button.SetBackgroundColour(wx.Colour(59, 130, 246))
                        self.G_Optimization_Button.SetForegroundColour(wx.WHITE)
                        self.G_Optimization_Button.SetFont(wx.Font(11, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD))
                        self.G_Optimization_Button.Bind(wx.EVT_BUTTON, self.ON_G_OPTIMIZATON)
                        self.G_Optimization_Button.SetToolTip(wx.ToolTip("Find optimal diffraction G(hkl) for maximum EMCD signal"))
                        content_sizer.Add(self.G_Optimization_Button, flag=wx.LEFT | wx.RIGHT | wx.EXPAND, border=25)
                        
                        content_sizer.AddSpacer(15)
                        
                        # Info text
                        info_text = wx.StaticText(content_panel, -1, "Maximize EMCD signal intensity")
                        info_text.SetFont(wx.Font(9, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_ITALIC, wx.FONTWEIGHT_NORMAL))
                        info_text.SetForegroundColour(wx.Colour(107, 114, 128))
                        content_sizer.Add(info_text, flag=wx.ALIGN_CENTER)
                        
                        content_panel.SetSizer(content_sizer)
                        main_sizer.Add(content_panel, proportion=1, flag=wx.EXPAND)
                        
                        # Bottom panel with Close button
                        bottom_panel = wx.Panel(main_panel)
                        bottom_panel.SetBackgroundColour(wx.Colour(243, 244, 246))
                        bottom_sizer = wx.BoxSizer(wx.VERTICAL)

                        self.Menu_Exit_Button = wx.Button(bottom_panel, -1, "Close", size=(100, 36))
                        self.Menu_Exit_Button.SetBackgroundColour(wx.Colour(107, 114, 128))
                        self.Menu_Exit_Button.SetForegroundColour(wx.WHITE)
                        self.Menu_Exit_Button.SetFont(wx.Font(10, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_NORMAL))
                        self.Menu_Exit_Button.Bind(wx.EVT_BUTTON, self.ON_MENU_EXIT)
                        bottom_sizer.Add(self.Menu_Exit_Button, flag=wx.ALL | wx.ALIGN_CENTER, border=12)
                        
                        bottom_panel.SetSizer(bottom_sizer)
                        main_sizer.Add(bottom_panel, flag=wx.EXPAND)

                        main_panel.SetSizer(main_sizer)
                        self.Menu_Frame.Show()

            #------------ Binding function of the above class -------------------------------------------------------------

            def ON_MENU_EXIT(self, event):
                        self.Menu_Frame.Close()
                        event.Skip()

            #**************************************************************************************************************************************
            #------------- After Selecting the G optimization button -------------------------------------------------------------------------------------------------------------------------

            def ON_G_OPTIMIZATON(self, event):
                        #----- Closing the previous window ---------------------------------------------------------------------------------------------------
                        #----- A safe option is to hide the frame rather then to destroy it ------------------------------------------------------
                        self.Menu_Frame.Hide()

            #------------- Tell to user to load the structure file --------------------------------------------------------------------------------------------
                        dlg = wx.MessageDialog(None, 'Load the structure file', '', wx.OK | wx.CANCEL)
                        val = dlg.ShowModal()

                        if val == wx.ID_CANCEL:
                                    dlg.Destroy()

                        if val == wx.ID_OK:
                                    dlg.Destroy()
                                    import backend.G_Optimization.G_Optimization_class as GOPTI
                                    GOPTI.Do_G_Optimization()
                        else:
                                    dlg.Destroy()

                        event.Skip()

#------------------ When plan to extend for the heigher version of the code and add more functionality for the calculation ----------------------------------
#************ Class to make the frame to gather the input for the extinction distance calculation ------------------------------------------------------------------

class Make_Extinction_Distance_Menu(wx.Frame):
            def __init__(self):
                        wx.Frame.__init__(self, None, title="Extinction Distance Calculator")
                        self.Menu_Dimension_X = (Main_Frame.Create_Main_Dialog().Window_Size_X) / 4
                        self.Menu_Dimension_Y = (Main_Frame.Create_Main_Dialog().Window_Size_Y) / 4

                        self.SetSize((int(self.Menu_Dimension_X), int(self.Menu_Dimension_Y)))
                        self.Center()
                        self.Menu_Panel = wx.Panel(self, style=wx.SUNKEN_BORDER)
                        self.Menu_Panel.SetBackgroundColour(Theme.get_wx_color(Theme.BG_WHITE))





##-********** Class to make the menu for the mult, genpot, dd class frame ---------------------------------------------------------------------------------------------------------