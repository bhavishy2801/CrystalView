# -*- coding: utf-8 -*-
"""
Make_Main_Menu — Calculation-selection menu and placeholder menus.

Classes
-------
MakeOptionMenu        Main pop-up with available calculations.
MakeExtinctionMenu    Placeholder for future extinction-distance dialog.
"""

import wx
import os
import sys

# ---------------------------------------------------------------------------
# Path setup
# ---------------------------------------------------------------------------
MAKE_MENUS_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.dirname(MAKE_MENUS_DIR)
PROJECT_ROOT = os.path.dirname(FRONTEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

import EMCD_GUI_beta as Main_Frame
from frontend.ui_theme import Theme, Fonts


# ═══════════════════════════════════════════════════════════════════════════
# MakeOptionMenu — list of available calculations
# ═══════════════════════════════════════════════════════════════════════════

class MakeOptionMenu:
    """Pop-up window listing the available EMCD calculations."""

    def show_menu(self):
        """Build and display the menu frame."""
        self.Menu_Frame = wx.Frame(
            None, title="Calculations",
            style=wx.DEFAULT_FRAME_STYLE & ~wx.MAXIMIZE_BOX,
        )
        self.Menu_Frame.SetSize((360, 280))
        self.Menu_Frame.Center()

        # --- Main panel ---
        main_panel = wx.Panel(self.Menu_Frame)
        main_panel.SetBackgroundColour(wx.Colour(250, 250, 252))
        main_sizer = wx.BoxSizer(wx.VERTICAL)

        # Header
        header_panel = wx.Panel(main_panel, size=(-1, 60))
        header_panel.SetBackgroundColour(wx.Colour(45, 55, 72))
        header_sizer = wx.BoxSizer(wx.VERTICAL)
        header_text = wx.StaticText(header_panel, -1, "EMCD Calculations")
        header_text.SetFont(wx.Font(14, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD))
        header_text.SetForegroundColour(wx.WHITE)
        header_sizer.Add(header_text, flag=wx.ALL | wx.ALIGN_CENTER, border=18)
        header_panel.SetSizer(header_sizer)
        main_sizer.Add(header_panel, flag=wx.EXPAND)

        # Content
        content_panel = wx.Panel(main_panel)
        content_panel.SetBackgroundColour(wx.Colour(250, 250, 252))
        content_sizer = wx.BoxSizer(wx.VERTICAL)
        content_sizer.AddSpacer(20)

        self.G_Optimization_Button = wx.Button(content_panel, -1, "Optimize G (hkl)", size=(-1, 48))
        self.G_Optimization_Button.SetBackgroundColour(wx.Colour(59, 130, 246))
        self.G_Optimization_Button.SetForegroundColour(wx.WHITE)
        self.G_Optimization_Button.SetFont(wx.Font(11, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD))
        self.G_Optimization_Button.SetToolTip("Find optimal G(hkl) for maximum EMCD signal")
        self.G_Optimization_Button.Bind(wx.EVT_BUTTON, self._on_g_optimization)
        content_sizer.Add(self.G_Optimization_Button, flag=wx.LEFT | wx.RIGHT | wx.EXPAND, border=25)

        content_sizer.AddSpacer(15)
        info = wx.StaticText(content_panel, -1, "Maximize EMCD signal intensity")
        info.SetFont(wx.Font(9, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_ITALIC, wx.FONTWEIGHT_NORMAL))
        info.SetForegroundColour(wx.Colour(107, 114, 128))
        content_sizer.Add(info, flag=wx.ALIGN_CENTER)

        content_panel.SetSizer(content_sizer)
        main_sizer.Add(content_panel, proportion=1, flag=wx.EXPAND)

        # Footer — Close button
        bottom_panel = wx.Panel(main_panel)
        bottom_panel.SetBackgroundColour(wx.Colour(243, 244, 246))
        bottom_sizer = wx.BoxSizer(wx.VERTICAL)
        close_btn = wx.Button(bottom_panel, -1, "Close", size=(100, 36))
        close_btn.SetBackgroundColour(wx.Colour(107, 114, 128))
        close_btn.SetForegroundColour(wx.WHITE)
        close_btn.Bind(wx.EVT_BUTTON, self._on_close)
        bottom_sizer.Add(close_btn, flag=wx.ALL | wx.ALIGN_CENTER, border=12)
        bottom_panel.SetSizer(bottom_sizer)
        main_sizer.Add(bottom_panel, flag=wx.EXPAND)

        main_panel.SetSizer(main_sizer)
        self.Menu_Frame.Show()

    # Backward-compatible alias
    Show_Menu_Opition = show_menu

    # ------------------------------------------------------------------
    # Event handlers
    # ------------------------------------------------------------------
    def _on_close(self, event):
        self.Menu_Frame.Close()
        event.Skip()

    def _on_g_optimization(self, event):
        self.Menu_Frame.Hide()
        dlg = wx.MessageDialog(None, "Load the structure file", "", wx.OK | wx.CANCEL)
        result = dlg.ShowModal()
        dlg.Destroy()

        if result == wx.ID_OK:
            import backend.G_Optimization.G_Optimization_class as GOPTI
            GOPTI.Do_G_Optimization()

        event.Skip()


# Backward-compatible alias
Make_Option_Menu = MakeOptionMenu


# ═══════════════════════════════════════════════════════════════════════════
# MakeExtinctionMenu — placeholder for future feature
# ═══════════════════════════════════════════════════════════════════════════

class MakeExtinctionMenu(wx.Frame):
    """Stub dialog for an extinction-distance calculator (future work)."""

    def __init__(self):
        ins = Main_Frame.CreateMainDialog()
        w = ins.Window_Size_X // 4
        h = ins.Window_Size_Y // 4
        super().__init__(None, title="Extinction Distance Calculator")
        self.SetSize((w, h))
        self.Center()
        self.Menu_Panel = wx.Panel(self, style=wx.SUNKEN_BORDER)
        self.Menu_Panel.SetBackgroundColour(Theme.get_wx_color(Theme.BG_WHITE))


# Backward-compatible alias
Make_Extinction_Distance_Menu = MakeExtinctionMenu